$ErrorActionPreference = 'Stop'
$srcDir = Join-Path $PSScriptRoot 'src'
$root = if (Test-Path $srcDir -PathType Container) { (Resolve-Path $srcDir).Path } else { (Resolve-Path $PSScriptRoot).Path }
$rootWithSep = $root.TrimEnd('\', '/') + [IO.Path]::DirectorySeparatorChar
$port = 8051
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()
Write-Host "8051 Simulator running at http://localhost:$port/  (close this window to stop)"
Start-Process "http://localhost:$port/"
$mime = @{ '.html'='text/html; charset=utf-8'; '.js'='application/javascript; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.png'='image/png'; '.svg'='image/svg+xml'; '.txt'='text/plain; charset=utf-8' }
while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $path = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath.TrimStart('/'))
    if ([string]::IsNullOrEmpty($path)) { $path = 'index.html' }
    $file = Join-Path $root $path
    $res = $ctx.Response
    $res.Headers.Add('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
    $res.Headers.Add('X-Content-Type-Options', 'nosniff')
    if ((Test-Path $file -PathType Leaf) -and ((Resolve-Path $file).Path.StartsWith($rootWithSep, [StringComparison]::OrdinalIgnoreCase))) {
        $bytes = [IO.File]::ReadAllBytes($file)
        $ext = [IO.Path]::GetExtension($file).ToLower()
        $res.ContentType = if ($mime[$ext]) { $mime[$ext] } else { 'application/octet-stream' }
        $res.OutputStream.Write($bytes, 0, $bytes.Length)
    } else { $res.StatusCode = 404 }
    $res.Close()
}
