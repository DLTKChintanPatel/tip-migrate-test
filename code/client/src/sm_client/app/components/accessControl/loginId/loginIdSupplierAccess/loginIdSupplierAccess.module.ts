import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { SupplierFindFormModule } from "../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { loginIdSupplierAccessState } from "./loginIdSupplierAccess.state";
import { loginIdSupplierAccessComponent } from "./loginIdSupplierAccess.component";

@NgModule({
    declarations: [
        loginIdSupplierAccessComponent
    ],
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        GridModule,
        SupplierFindFormModule,
        UIRouterModule.forChild({
            states: [
                loginIdSupplierAccessState
            ]
        }),
    ]
})
class LoginIdSupplierAccessModule {};

export { LoginIdSupplierAccessModule };