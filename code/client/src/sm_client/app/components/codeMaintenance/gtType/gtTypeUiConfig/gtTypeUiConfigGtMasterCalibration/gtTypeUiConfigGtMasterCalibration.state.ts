import { Ng2StateDeclaration } from "@uirouter/angular";
import { DmParentDocumentComponent } from "src/sm_client/app/components/documentManagement/dmProcess/dmEvaluation/dmParentDocument/dmParentDocument.component";

export const gtTypeUiConfigDmParentDocumentState: Ng2StateDeclaration = { 
  name: "app.gttype.gttypeuiconfig.parentdocument",
  url: "/parentdocument",
  component: DmParentDocumentComponent,
};