import {Ng2StateDeclaration} from "@uirouter/angular";
import {DocumentViewer} from './documentViewer.component';

export const documentViewerState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.documentviewer",
  url: "/documentviewer",
  component: DocumentViewer,
  abstract: true
};