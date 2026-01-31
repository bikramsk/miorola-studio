import { StructureBuilder } from 'sanity/structure'

export const myStructure = (S: StructureBuilder) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Homepage')
        .child(S.document().schemaType('homepage').documentId('homepage')),
      S.listItem()
        .title('Announcement Bar')
        .child(S.document().schemaType('announcement').documentId('announcement')),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (listItem) => !['announcement', 'homepage'].includes(listItem.getId()!)
      ),
    ])
