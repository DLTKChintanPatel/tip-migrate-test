import { TipDownloadFileModule } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: UI-Router import disabled during Angular Router migration
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { RouterModule } from "@angular/router";
import { ModuleAccessGuard } from '../../guards/module-access.guard';
import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
import { FormsModule } from '@angular/forms';
import { TcmWorkOrderRelationListModule } from "./tcmWorkOrderRelationList/tcmWorkOrderRelationList.module";
import { WorkOrderFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipDownloadFileModule,
        WorkOrderFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./tcmWorkOrderRelation.component').then(m => m.TcmWorkOrderRelationListModule),
    children: []
  }
]),
        TcmWorkOrderRelationListModule,
        TcmWorkOrderRelationComponent
    ],
})
class TcmWorkOrderRelationModule { }
export { TcmWorkOrderRelationModule };