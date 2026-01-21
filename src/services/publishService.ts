
import { snapshots, structures, contracts, templates } from './store'

export function publish(documentId: string) {
  const list = snapshots.get(documentId) || []
  const snapshotVersion = list.length + 1

  const snapshot = {
    documentId,
    snapshotVersion,
    structureVersion: structures.get(documentId).slice(-1)[0].version,
    dataContractVersion: contracts.get(documentId).slice(-1)[0].version,
    templateVersion: templates.get(documentId).slice(-1)[0].version
  }

  list.push(snapshot)
  snapshots.set(documentId, list)
  return snapshot
}
