// LINT_TAG 556CD83C8147F6B1FC7D56D171D5B4D64CF552887A878DCB67706142A87F26C3
import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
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
import { mdRoutingQueryState } from "./mdRoutingQuery.state";
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";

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
      UIRouterModule.forChild({
        states: [
            mdRoutingQueryState
        ]
      }),
    ],
    declarations: [MdRoutingQueryComponent]
  })

class MdRoutingQueryModule { }

export { MdRoutingQueryModule };