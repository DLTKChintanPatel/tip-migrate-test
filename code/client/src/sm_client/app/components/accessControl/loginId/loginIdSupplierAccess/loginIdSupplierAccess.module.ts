import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DxCheckBoxModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { SupplierFindFormModule } from "../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { loginIdSupplierAccessState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
})
class LoginIdSupplierAccessModule {};

export { LoginIdSupplierAccessModule };