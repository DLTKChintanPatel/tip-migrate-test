import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { SupplierFindFormModule } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipAuditTrailModule } from "../../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { RiFaiInspectModule } from "./riFaiInspect/riFaiInspect.module";
import { RiFaiListModule } from "./riFaiList/riFaiList.module";
import { RiFaiQueryModule } from "./riFaiQuery/riFaiQuery.module";
// import { TipDownloadFileModule } from './riFai.component';

@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        CommonModule,
        PartNumberFindFormModule,
        SupplierFindFormModule,
        TipInfoDrilldownModule,
        TipAuditTrailModule,
        RiFaiQueryModule,
        RiFaiListModule,
        RiFaiInspectModule,
        // TipDownloadFileModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./riFai').then(m => m.RiFaiInspectModule),
    children: []
  }
]),
        RiFai
    ],
})
  class RiFaiModule { }

export { RiFaiModule };