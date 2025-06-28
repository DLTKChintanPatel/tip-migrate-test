import { Ng2StateDeclaration } from '@uirouter/angular';
import { DmReleasedDocumentComponent } from './dmReleasedDocument.component';

export const dmReleasedDocumentState: Ng2StateDeclaration = {
  name: "app.documentmanagement.dmprocess.dmreleaseddocument",
  url: "/dmreleaseddocument",
  component: DmReleasedDocumentComponent,
};