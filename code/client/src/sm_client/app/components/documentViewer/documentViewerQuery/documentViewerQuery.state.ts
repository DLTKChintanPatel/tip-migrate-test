import {Ng2StateDeclaration} from "@uirouter/angular";
import {DocumentViewerQuery} from './documentViewerQuery.component';

export const documentViewerQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.documentviewer.documentviewerquery",
  url: "/documentviewerquery",
  component: DocumentViewerQuery
};