// LINT_TAG 33D8FE3B77C99830F0AFF68FED62E1C732A01ED44115C71685168720F3D08CFF
'use strict';
import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { DxCheckBoxModule } from "devextreme-angular";

import { WorkOrderFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { ProjectFindFormModule } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.module";
import { ContractFindFormModule  } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.module";
import { ProductGroupFindFormModule  } from "src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.module";
import { ProductSubGroupFindFormModule  } from "src/sm_client/app/components/common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.module";
import { CustomerFindFormModule } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.module";
import { RouteCodeFindFormModule  } from "src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";
import { NonconformanceFindFormModule  } from "src/sm_client/app/components/common/findFormAngular/nonconformanceFindForm/nonconformanceFindForm.module";
import { OperationFindFormModule  } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module";
import { WorkCenterFindFormModule  } from "src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { DepartmentFindFormModule  } from "src/sm_client/app/components/common/findFormAngular/departmentFindForm/departmentFindForm.module";
import { ProcessFindFormModule  } from "src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.module";
import { LoginIdFindFormModule  } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { RepairOrderFindFormModule } from "src/sm_client/app/components/common/findFormAngular/repairOrderFindForm/repairOrderFindForm.module";
import { AssetNumberFindFormModule  } from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { SkillLevelFindFormModule  } from "src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module";
import { WorkOrderTypeFindFormModule  } from "src/sm_client/app/components/common/findFormAngular/workOrderTypeFindForm/workOrderTypeFindForm.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";

// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled - converted to Angular Router
// import { workInstructionQueryState } from "./workInstructionQuery.state"
import { WorkInstructionQueryComponent } from "./workInstructionQuery.component"
import { TipDateFieldModule } from "src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        DxCheckBoxModule,
        WorkOrderFindFormModule,
        PartNumberFindFormModule,
        ProjectFindFormModule,
        ContractFindFormModule,
        ProductGroupFindFormModule,
        ProductSubGroupFindFormModule,
        CustomerFindFormModule,
        RouteCodeFindFormModule,
        NonconformanceFindFormModule,
        OperationFindFormModule,
        WorkCenterFindFormModule,
        DepartmentFindFormModule,
        ProcessFindFormModule,
        LoginIdFindFormModule,
        RepairOrderFindFormModule,
        AssetNumberFindFormModule,
        SkillLevelFindFormModule,
        WorkOrderTypeFindFormModule,
        TipInfoDrilldownModule,
        TipDateFieldModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        WorkInstructionQueryComponent
    ],
})
class WorkInstructionQueryModule {};

export { WorkInstructionQueryModule };
