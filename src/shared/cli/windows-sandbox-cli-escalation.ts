/** Codex's Windows sandbox account cannot read OrcaFleet's install (#49301) or its runtime metadata (#56562),
 *  so its shell cannot run the CLI or reach Orca. `laterCommand` names the command the agent most needs
 *  to keep working, such as worker_done. */
export function windowsSandboxCliEscalationRule(cli: string, laterCommand: string): string {
  return `On Windows, if a sandboxed shell reports \`${cli}\` as not recognized or access denied before OrcaFleet itself runs, or \`${cli}\` reports permission denied reading OrcaFleet runtime metadata or connecting to OrcaFleet, the sandbox cannot reach OrcaFleet: re-run that command, and later \`${cli}\` commands including ${laterCommand}, with escalated permissions.`
}
