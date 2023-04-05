import {Ng2StateDeclaration} from "@uirouter/angular";
import { DocumentViewerList } from "../../../documentViewer/documentViewerList/documentViewerList.component";

export const unauthorizedDocumentViewerListState: Ng2StateDeclaration = { 
  name: "app.unauthorizeddocumentviewer.unauthorizeddocumentviewerlist",
  url: "/unauthorizeddocumentviewerlist",
  component: DocumentViewerList
};