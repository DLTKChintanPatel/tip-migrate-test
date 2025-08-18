import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// import { documentViewerListState } from ...;
import { DocumentViewerList } from './documentViewerList.component';
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { TipNodeViewModule } from "../../tipBasicComponents/tip-node-view/tip-node-view.module";
import { TipTreeListModule } from "../../tipBasicComponents/tip-tree-list/tip-tree-list.module";
import { TipDownloadFileModule } from "../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";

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
  ],
  declarations: [DocumentViewerList]
})
class DocumentViewerListModule { }

export { DocumentViewerListModule };
