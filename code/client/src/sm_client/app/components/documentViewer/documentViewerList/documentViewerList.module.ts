import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { DocumentViewerList } from './documentViewerList.component';
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { TipNodeViewModule } from "src/sm_client/app/components/tipBasicComponents/tip-node-view/tip-node-view.module";
import { TipTreeListModule } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        GenericCodeMaintenanceListModule,
        TipTreeListModule,
        TipNodeViewModule,
        TipDownloadFileModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        DocumentViewerList
    ],
})
class DocumentViewerListModule { }

export { DocumentViewerListModule };
