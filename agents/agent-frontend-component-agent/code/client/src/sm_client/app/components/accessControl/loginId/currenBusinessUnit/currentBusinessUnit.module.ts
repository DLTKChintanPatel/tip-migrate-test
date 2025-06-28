import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { SupplierFindFormModule } from "../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { CurrentBusinessUnitComponent } from "./currentBusinessUnit.component";
import { currentBusinessUnitState } from "./currentBusinessUnit.state";
import { DepartmentFindFormModule } from "../../../common/findFormAngular/departmentFindForm/departmentFindForm.module";
import { CustomerFindFormModule } from "../../../common/findFormAngular/customerFindForm/customerFindForm.module";
import { WorkShiftFindFormModule } from "../../../common/findFormAngular/workShiftFindForm/workShiftFindForm.module";
import { PersonnelTitleFindFormModule } from "../../../common/findFormAngular/personnelTitleFindForm/personnelTitleFindForm.module";
import { LoginIdFindFormModule } from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";

@NgModule({
    declarations: [
        CurrentBusinessUnitComponent
    ],
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        GridModule,
        SupplierFindFormModule,
        DxCheckBoxModule,
        UIRouterModule.forChild({
            states: [
                currentBusinessUnitState
            ]
        }),
        DepartmentFindFormModule,
        CustomerFindFormModule,
        WorkShiftFindFormModule,
        PersonnelTitleFindFormModule,
        LoginIdFindFormModule
    ]
})
class CurrentBusinessUnitModule {};

export { CurrentBusinessUnitModule };