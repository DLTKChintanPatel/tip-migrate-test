// LINT_TAG 556CD83C8147F6B1FC7D56D171D5B4D64CF552887A878DCB67706142A87F26C3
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
import { AssetNumberFindFormModule } from "../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { DepartmentFindFormModule } from "../../../common/findFormAngular/departmentFindForm/departmentFindForm.module";
import { FindFormModule } from "../../../common/findFormAngular/genericFindForm/findForm.module";
import { NonconformanceFindFormModule } from "../../../common/findFormAngular/nonconformanceFindForm/nonconformanceFindForm.module";
import { OperationFindFormModule } from "../../../common/findFormAngular/operationFindForm/operationFindForm.module";
import { ProcessFindFormModule } from "../../../common/findFormAngular/processFindForm/processFindForm.module";
import { SkillLevelFindFormModule } from "../../../common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module";
import { WorkCenterFindFormModule } from "../../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { MdRoutingQueryComponent } from "./mdRoutingQuery.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        GridModule,
        FindFormModule,
        DxCheckBoxModule,
        NonconformanceFindFormModule,
        OperationFindFormModule,
        WorkCenterFindFormModule,
        DepartmentFindFormModule,
        ProcessFindFormModule,
        AssetNumberFindFormModule,
        SkillLevelFindFormModule,
        TipDateFieldModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        MdRoutingQueryComponent
    ],
})

class MdRoutingQueryModule { }

export { MdRoutingQueryModule };