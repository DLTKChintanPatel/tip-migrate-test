import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";

import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { unauthorizedDocumentViewerState } from ...;
import { UnauthorizedDocumentViewerListModule } from "./dmViewerList/dmViewerList.module";
import { UnauthorizedDocumentViewerQueryModule } from "./dmViewerQuery/dmViewerQuery.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    UnauthorizedDocumentViewerQueryModule,
    UnauthorizedDocumentViewerListModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceTabsModule
  ],
  
})
class UnauthorizedDocumentViewerModule { }

export { UnauthorizedDocumentViewerModule };
