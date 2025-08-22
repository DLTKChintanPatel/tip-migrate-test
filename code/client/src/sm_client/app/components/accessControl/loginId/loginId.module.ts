import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { DxCheckBoxModule } from "devextreme-angular";
import { PersonnelIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/personnelIdFindForm/personnelIdFindForm.module";
import { CurrentBusinessUnitModule } from "./currenBusinessUnit/currentBusinessUnit.module";
import { ExportLicenseListModule } from "./exportLicenseList/exportLicenseList.module";
import { LoginIdComponent } from "./loginId.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { LoginIdDetailsModule } from "./loginIdDetails/loginIdDetails.module";
import { LoginIdListModule } from "./loginIdList/loginIdList.module";
import { LoginIdProgramCodeAccessModule } from "./loginIdProgramCodeAccess/loginIdProgramCodeAccess.module";
import { LoginIdProjectAccessModule } from "./loginIdProjectAccess/loginIdProjectAccess.module";
import { LoginIdQueryModule } from "./loginIdQuery/loginIdQuery.module";
import { LoginIdSupplierAccessModule } from "./loginIdSupplierAccess/loginIdSupplierAccess.module";
import { SecurityGroupListModule } from "./securityGroupList/securityGroupList.module";
// TipNavigationBarModule import removed - module does not exist
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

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
        // TipNavigationBarModule removed - module does not exist
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        LoginIdComponent
    ],
})
class LoginIdModule {};

export { LoginIdModule };