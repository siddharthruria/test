
import { contracts } from './store'

export function createDataContract(documentId: string, schema: any) {
  const versions = contracts.get(documentId) || []
  const version = versions.length + 1
  const contract = { documentId, version, schema }
  versions.push(contract)
  contracts.set(documentId, versions)
  return contract
}
