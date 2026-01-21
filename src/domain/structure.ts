
export interface Section {
  id: string
  type: 'BLOCK' | 'TABLE'
  required: boolean
}

export interface StructureDefinition {
  documentId: string
  version: number
  sections: Section[]
}
