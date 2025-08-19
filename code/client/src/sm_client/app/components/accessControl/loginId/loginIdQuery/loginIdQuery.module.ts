import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DxCheckBoxModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { CountryCodeFindFormModule } from "../../../common/findFormAngular/countryCodeFindForm/countryCodeFindForm.module";
import { CustomerFindFormModule } from "../../../common/findFormAngular/customerFindForm/customerFindForm.module";
import { DepartmentFindFormModule } from "../../../common/findFormAngular/departmentFindForm/departmentFindForm.module";
import { ProjectFindFormModule } from "../../../common/findFormAngular/projectFindForm/projectFindForm.module";
import { SecurityGroupFindFormModule } from "../../../common/findFormAngular/securityGroupFindForm/securityGroupFindForm.module";
import { SupplierFindFormModule } from "../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { LoginIdQueryComponent } from "./loginIdQuery.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { loginIdQueryState } from ...;
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        SupplierFindFormModule,
        SecurityGroupFindFormModule,
        DepartmentFindFormModule,
        CountryCodeFindFormModule,
        ProjectFindFormModule,
        SupplierFindFormModule,
        CustomerFindFormModule,
        DxCheckBoxModule,
        TipDateFieldModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [
        LoginIdQueryComponent
    ]
})
class LoginIdQueryModule {};

export { LoginIdQueryModule };