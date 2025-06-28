import {Ng2StateDeclaration} from "@uirouter/angular";
import { DocumentViewer } from "../../documentViewer/documentViewer.component";

export const unauthorizedDocumentViewerState: Ng2StateDeclaration = { 
  name: "app.unauthorizeddocumentviewer",
  url: "/unauthorizeddocumentviewer",
  component: DocumentViewer,
  abstract: true
};