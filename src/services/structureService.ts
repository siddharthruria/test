
import { structures } from './store'

export function createStructure(documentId: string, sections: any[]) {
  const versions = structures.get(documentId) || []
  const version = versions.length + 1
  const structure = { documentId, version, sections }
  versions.push(structure)
  structures.set(documentId, versions)
  return structure
}
