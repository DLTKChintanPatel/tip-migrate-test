import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";// MIGRATION: State files will be converted to Angular Router routes
// import { unauthorizedDocumentViewerListState } from ...;
import { GenericCodeMaintenanceListModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { TipDownloadFileModule } from "../../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { TipNodeViewModule } from "../../../tipBasicComponents/tip-node-view/tip-node-view.module";
import { TipTreeListModule } from "../../../tipBasicComponents/tip-tree-list/tip-tree-list.module";

@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    GenericCodeMaintenanceListModule,
    TipTreeListModule,
    TipNodeViewModule,
    TipDownloadFileModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ]
})
class UnauthorizedDocumentViewerListModule { }

export { UnauthorizedDocumentViewerListModule };
