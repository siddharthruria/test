
import { templates } from './store'

export function uploadTemplate(documentId: string, html: string) {
  const versions = templates.get(documentId) || []
  const version = versions.length + 1
  const template = { documentId, version, html }
  versions.push(template)
  templates.set(documentId, versions)
  return template
}
