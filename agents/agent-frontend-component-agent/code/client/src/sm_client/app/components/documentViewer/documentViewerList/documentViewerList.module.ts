import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { documentViewerListState } from './documentViewerList.state';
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
    UIRouterModule.forChild({
      states: [
        documentViewerListState
      ]
    }),
  ],
  declarations: [DocumentViewerList]
})
class DocumentViewerListModule { }

export { DocumentViewerListModule };
