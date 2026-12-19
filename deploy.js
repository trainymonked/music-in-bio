import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const repoRoot = fileURLToPath(new URL('.', import.meta.url))
const sshTarget = 'vps'
const remoteRoot = '/opt/music-in-bio'
const service = 'music-in-bio.service'

function run(command, args) {
  execFileSync(command, args, { cwd: repoRoot, stdio: 'inherit' })
}

run('scp', ['-r', 'src', 'package.json', 'package-lock.json', `${sshTarget}:${remoteRoot}/`])

const remoteCommand = [
  `cd ${remoteRoot}`,
  '. "$HOME/.nvm/nvm.sh"',
  'npm ci --omit=dev',
  `sudo -n systemctl restart ${service}`,
  `systemctl is-active ${service}`,
].join(' && ')

run('ssh', [sshTarget, remoteCommand])
console.log('Done. music-in-bio deployed.')
