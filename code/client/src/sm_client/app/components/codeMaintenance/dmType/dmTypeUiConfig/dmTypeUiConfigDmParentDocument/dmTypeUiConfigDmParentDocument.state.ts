import { Ng2StateDeclaration } from "@uirouter/angular";
import { DmParentDocumentComponent } from "../../../../documentManagement/dmProcess/dmEvaluation/dmParentDocument/dmParentDocument.component";

export const dmTypeUiConfigDmParentDocumentState: Ng2StateDeclaration = { 
  name: "app.dmtype.dmtypeuiconfig.parentdocument",
  url: "/parentdocument",
  component: DmParentDocumentComponent,
};