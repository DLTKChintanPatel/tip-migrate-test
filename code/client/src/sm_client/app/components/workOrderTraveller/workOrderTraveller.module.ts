import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UIRouterModule with Angular Router  
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { DxCheckBoxModule, DxTemplateModule } from "devextreme-angular";
import { PartNumberFindFormModule } from "../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { ProjectFindFormModule } from "../common/findFormAngular/projectFindForm/projectFindForm.module";
import { RouteCodeFindFormModule } from "../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";
import { WorkCenterFindFormModule } from "../common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { WorkOrderFindFormModule } from "../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { TipDownloadFileModule } from "../tipBasicComponents/tip-download-file/tip-download-file.module";
import { WorkOrderTraveller } from "./workOrderTraveller.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: Duplicate import removed

@NgModule({
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
		TipTrimSpaceModule,
        PartNumberFindFormModule,
        WorkOrderFindFormModule,
        ProjectFindFormModule,
        WorkCenterFindFormModule,
        RouteCodeFindFormModule,
        DxTemplateModule,
        TipDownloadFileModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [
        WorkOrderTraveller
    ],
    exports: [
        WorkOrderTraveller
    ],})

class WorkOrderTravellerModule {  }

export { WorkOrderTravellerModule };