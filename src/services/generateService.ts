
import { snapshots, templates, instances } from './store'
import { renderPdf } from '../renderer/pdfRenderer'
import { v4 as uuid } from 'uuid'

export function generate(documentId: string, data: any) {
  const snapshot = snapshots.get(documentId).slice(-1)[0]
  const template = templates.get(documentId).find(t => t.version === snapshot.templateVersion)

  const html = template.html.replace('{{name}}', data.name)
  const pdf = renderPdf(html)

  const instance = {
    id: uuid(),
    documentId,
    snapshotVersion: snapshot.snapshotVersion,
    pdf
  }

  const list = instances.get(documentId) || []
  list.push(instance)
  instances.set(documentId, list)

  return instance
}
