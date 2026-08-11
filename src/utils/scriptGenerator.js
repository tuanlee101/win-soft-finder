/**
 * WinSoft Pulse - Script Generator Utility
 */

export function generateWingetCommand(wingetId) {
  return `winget install --id ${wingetId} -e --accept-package-agreements --accept-source-agreements`;
}

export function generateBatchPowerShellScript(selectedSoftwareList) {
  if (!selectedSoftwareList || selectedSoftwareList.length === 0) {
    return '# Chưa chọn phần mềm nào';
  }

  const dateStr = new Date().toLocaleDateString('vi-VN');
  const appNames = selectedSoftwareList.map((s) => s.name).join(', ');
  
  let scriptLines = [
    `# =========================================================`,
    `# WinSoft Pulse - Kịch bản Cài đặt Hàng loạt cho Windows`,
    `# Ngày tạo: ${dateStr}`,
    `# Số lượng phần mềm: ${selectedSoftwareList.length}`,
    `# Ứng dụng: ${appNames}`,
    `# =========================================================\n`,
    `Write-Host "🚀 Đang khởi động tiến trình cài đặt phần mềm WinSoft Bundle..." -ForegroundColor Cyan`,
    `Write-Host "Tổng số phần mềm cần cài: ${selectedSoftwareList.length}\n" -ForegroundColor Yellow`,
    ``,
    `# Kiểm tra quyền Administrator`,
    `$isAdmin = ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)`,
    `if (-not $isAdmin) {`,
    `    Write-Host "⚠️ Cảnh báo: Bạn nên chạy PowerShell bằng quyền Administrator để tránh gián đoạn!" -ForegroundColor DarkYellow`,
    `}`,
    ``,
    `$apps = @(`
  ];

  selectedSoftwareList.forEach((app) => {
    scriptLines.push(`    @{ Name = "${app.name}"; Id = "${app.wingetId}" },`);
  });

  scriptLines.push(`)`);
  scriptLines.push(``);
  scriptLines.push(`$successCount = 0`);
  scriptLines.push(`$failedApps = @()`);
  scriptLines.push(``);
  scriptLines.push(`foreach ($app in $apps) {`);
  scriptLines.push(`    Write-Host "--------------------------------------------------------" -ForegroundColor DarkGray`);
  scriptLines.push(`    Write-Host "⏳ Đang cài đặt: $($app.Name) ($($app.Id))..." -ForegroundColor Green`);
  scriptLines.push(`    $process = Start-Process winget -ArgumentList "install --id $($app.Id) -e --accept-package-agreements --accept-source-agreements --silent" -Wait -NoNewWindow -PassThru`);
  scriptLines.push(`    if ($process.ExitCode -eq 0 -or $process.ExitCode -eq -1978335189) {`);
  scriptLines.push(`        Write-Host "✅ Cài đặt thành công: $($app.Name)" -ForegroundColor Green`);
  scriptLines.push(`        $successCount++`);
  scriptLines.push(`    } else {`);
  scriptLines.push(`        Write-Host "❌ Cài đặt thất bại hoặc ứng dụng đã có sẵn: $($app.Name) (Exit code: $($process.ExitCode))" -ForegroundColor Red`);
  scriptLines.push(`        $failedApps += $app.Name`);
  scriptLines.push(`    }`);
  scriptLines.push(`}`);
  scriptLines.push(``);
  scriptLines.push(`Write-Host "\n========================================================" -ForegroundColor Cyan`);
  scriptLines.push(`Write-Host "🎉 HOÀN THÀNH SETUP MÁY TÍNH!" -ForegroundColor Cyan`);
  scriptLines.push(`Write-Host "Đã cài đặt thành công: $successCount / $($apps.Count) ứng dụng." -ForegroundColor Green`);
  scriptLines.push(`if ($failedApps.Count -gt 0) {`);
  scriptLines.push(`    Write-Host "Các ứng dụng chưa thể cài: $($failedApps -join ', ')" -ForegroundColor Red`);
  scriptLines.push(`}`);
  scriptLines.push(`Write-Host "========================================================\n" -ForegroundColor Cyan`);
  scriptLines.push(`Read-Host -Prompt "Nhấn Enter để thoát..."`);

  return scriptLines.join('\n');
}

export function generateOneLinerCommand(selectedSoftwareList) {
  if (!selectedSoftwareList || selectedSoftwareList.length === 0) return '';
  
  const ids = selectedSoftwareList.map(s => `winget install --id ${s.wingetId} -e --accept-package-agreements --accept-source-agreements`).join(' ; ');
  return ids;
}

export function downloadScriptFile(content, filename = 'WinSoft-Setup-Bundle.ps1') {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
