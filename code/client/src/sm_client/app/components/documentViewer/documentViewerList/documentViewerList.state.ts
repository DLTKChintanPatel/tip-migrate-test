import {Ng2StateDeclaration} from "@uirouter/angular";
import {DocumentViewerList} from './documentViewerList.component';

export const documentViewerListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.documentviewer.documentviewerlist",
  url: "/documentviewerlist",
  component: DocumentViewerList
};