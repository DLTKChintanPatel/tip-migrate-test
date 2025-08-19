// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DmParentDocumentComponent } from "src/sm_client/app/components/documentManagement/dmProcess/dmEvaluation/dmParentDocument/dmParentDocument.component";

export const dmTypeUiConfigDmParentDocumentRoute: Route = {
  path: 'parentdocument',
  component: DmParentDocumentComponent
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.dmtype.dmtypeuiconfig.parentdocument"
UI-Router: url: "/parentdocument"
Angular Router: path: "parentdocument"
*/