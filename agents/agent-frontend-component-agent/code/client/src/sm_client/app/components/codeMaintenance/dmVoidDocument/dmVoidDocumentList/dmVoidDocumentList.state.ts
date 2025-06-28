import {Ng2StateDeclaration} from "@uirouter/angular";
import {DmVoidDocumentList} from './dmVoidDocumentList.component';

export const dmVoidDocumentListState: Ng2StateDeclaration = { 
  name: "app.dmvoiddocument.dmvoiddocumentlist",
  url: "/dmvoiddocumentlist",
  component: DmVoidDocumentList
};