import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { unauthorizedDocumentViewerState } from "./dmViewer.state";
import { UnauthorizedDocumentViewerListModule } from "./dmViewerList/dmViewerList.module";
import { UnauthorizedDocumentViewerQueryModule } from "./dmViewerQuery/dmViewerQuery.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        unauthorizedDocumentViewerState
      ]
    }),
    UnauthorizedDocumentViewerQueryModule,
    UnauthorizedDocumentViewerListModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceTabsModule
  ],
  entryComponents: []
})
class UnauthorizedDocumentViewerModule { }

export { UnauthorizedDocumentViewerModule };
