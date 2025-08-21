import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { BrowserModule } from '@angular/platform-browser';
import { ChangeLanguageComponent } from "./admin/userpref/changeLanguage.component";
import { EnableLanguageComponent } from "./admin/userpref/enableLanguage.component";
import { BusinessUnitComponent } from './admin/businessUnit.component';
import { PasswordMgmtComponent } from "./admin/passwordMgmt.component";
import { SessionTimeoutAndLogoutComponent } from "./admin/sessionTimeoutAndLogout.component";
import { AboutComponent } from "./admin/about.component";
import { UserPreferenceComponent } from "./admin/userpref/userPreference.component";
import { NewUserDetectAndLogoutComponent } from "./admin/newUserDetectAndLogout.component";
import { WarningMessageComponent } from "./global/warningMessage.component";
import { LicenseVerificationComponent } from "./global/licenseVerification.component";
import { ClockONOFFhandlerComponent } from "./sfe/clockONOFFhandler.component";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { NgMultiSelectDropDownModule } from "ng-multiselect-dropdown";
import { GridModule } from "../../components/tipBasicComponents/grid/grid.module";
import { EnabledModulesComponent  } from './admin/userpref/enabledModules.component';

@NgModule({
    imports: [
        BrowserModule,
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        NgMultiSelectDropDownModule,
        GridModule
    ],
    declarations: [
        ChangeLanguageComponent,
        EnableLanguageComponent,
        BusinessUnitComponent,
        PasswordMgmtComponent,
        SessionTimeoutAndLogoutComponent,
        AboutComponent,
        UserPreferenceComponent,
        NewUserDetectAndLogoutComponent,
        WarningMessageComponent,
        LicenseVerificationComponent,
        ClockONOFFhandlerComponent,
        EnabledModulesComponent
    ],
    exports: [
        ChangeLanguageComponent,
        EnableLanguageComponent,
        BusinessUnitComponent,
        PasswordMgmtComponent,
        SessionTimeoutAndLogoutComponent,
        AboutComponent,
        UserPreferenceComponent,
        NewUserDetectAndLogoutComponent,
        WarningMessageComponent,
        LicenseVerificationComponent,
        ClockONOFFhandlerComponent,
        EnabledModulesComponent
    ],
})
class TipMenuItemComponentsModule { }

export { TipMenuItemComponentsModule };
