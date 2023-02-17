import {Ng2StateDeclaration} from "@uirouter/angular";
import { DmParentDocumentComponent } from "./dmParentDocument.component";

export const dmParentDocumentState: Ng2StateDeclaration = {
  name: "app.documentmanagement.dmprocess.dmevaluation.dmparentdocument",
  url: "/dmparentdocument",
  component: DmParentDocumentComponent,
  params: {
    "dmsn":          null,
    "ncsn":          null,
    "goToApprovals": false
  }
};