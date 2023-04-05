import {Ng2StateDeclaration} from "@uirouter/angular";
import { DocumentViewerQuery } from "../../../documentViewer/documentViewerQuery/documentViewerQuery.component";

export const unauthorizedDocumentViewerQueryState: Ng2StateDeclaration = { 
  name: "app.unauthorizeddocumentviewer.unauthorizeddocumentviewerquery",
  url: "/unauthorizeddocumentviewerquery",
  component: DocumentViewerQuery
};