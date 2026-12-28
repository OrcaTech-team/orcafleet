import type { Translate } from '../i18n/mobile-i18n'

function isOrcaInstallUrl(data: string): boolean {
  try {
    const url = new URL(data.trim())
    const path = url.pathname.replace(/\/$/, '')
    switch (url.origin) {
      case 'https://apps.apple.com':
        return /^\/(?:[a-z]{2}\/)?app\/(?:[^/]+\/)?id6766130217$/.test(path)
      // onorcafleet.orcatech.online: desktops released before the move to orcafleet.orcatech.online show the old host.
      case 'https://orcafleet.orcatech.online':
      case 'https://www.orcafleet.orcatech.online':
      case 'https://www.onorcafleet.orcatech.online':
      case 'https://onorcafleet.orcatech.online':
        return path === '/download/android'
      // Older desktops offered TestFlight and versioned APK downloads.
      case 'https://testflight.apple.com':
        return path === '/join/YjeGMQBA'
      case 'https://github.com':
        return /^\/stablyai\/orca\/releases\/download\/mobile-android-v[^/]+\/app-release\.apk$/.test(
          path
        )
      default:
        return false
    }
  } catch {
    return false
  }
}

export function getPairingScanErrorMessage(data: string, t: Translate): string {
  return isOrcaInstallUrl(data)
    ? t(
        'app.pairScan.downloadCodeScanned',
        'That’s the download code. Scan the pairing code in Settings → Mobile on your computer.'
      )
    : t('app.pairScan.invalidQrCode', 'Not a valid Orca QR code')
}
