import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DepartmentFindFormModule } from "../../../common/findFormAngular/departmentFindForm/departmentFindForm.module";
import { LoginIdFindFormModule } from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipPivotGridModule } from "../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";
import { LoginIdListComponent } from "./loginIdList.component";
import { loginIdListState } from "./loginIdList.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        GridModule,
        TipPivotGridModule,
        LoginIdFindFormModule,
        DepartmentFindFormModule,
        DxCheckBoxModule,
        UIRouterModule.forChild({
            states: [
                loginIdListState
            ]
          }),
    ],
    declarations: [
        LoginIdListComponent
    ]
})
class LoginIdListModule {};

export { LoginIdListModule };