import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DxCheckBoxModule } from "devextreme-angular";
import { PersonnelIdFindFormModule } from "../../common/findFormAngular/personnelIdFindForm/personnelIdFindForm.module";
import { CurrentBusinessUnitModule } from "./currenBusinessUnit/currentBusinessUnit.module";
import { ExportLicenseListModule } from "./exportLicenseList/exportLicenseList.module";
import { LoginIdComponent } from "./loginId.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { loginIdState } from ...;
import { LoginIdDetailsModule } from "./loginIdDetails/loginIdDetails.module";
import { LoginIdListModule } from "./loginIdList/loginIdList.module";
import { LoginIdProgramCodeAccessModule } from "./loginIdProgramCodeAccess/loginIdProgramCodeAccess.module";
import { LoginIdProjectAccessModule } from "./loginIdProjectAccess/loginIdProjectAccess.module";
import { LoginIdQueryModule } from "./loginIdQuery/loginIdQuery.module";
import { LoginIdSupplierAccessModule } from "./loginIdSupplierAccess/loginIdSupplierAccess.module";
import { SecurityGroupListModule } from "./securityGroupList/securityGroupList.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipNavigationBarModule } from "../../tipBasicComponents/tip-nav-bar/tip-nav-bar.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        PersonnelIdFindFormModule,
        DxCheckBoxModule,
        LoginIdQueryModule,
        LoginIdListModule,
        LoginIdDetailsModule,
        CurrentBusinessUnitModule,
        LoginIdSupplierAccessModule,
        LoginIdProjectAccessModule,
        LoginIdProgramCodeAccessModule,
        SecurityGroupListModule,
        ExportLicenseListModule,
        TipAttributeDirectivesModule,
        TipNavigationBarModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [
        LoginIdComponent
    ]
})
class LoginIdModule {};

export { LoginIdModule };