import {Ng2StateDeclaration} from "@uirouter/angular";
import {DmVoidDocument} from './dmVoidDocument.component';

export const dmVoidDocumentState: Ng2StateDeclaration = { 
  name: "app.dmvoiddocument",
  url: "/dmvoiddocument",
  component: DmVoidDocument,
  abstract: true
};