import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DxCheckBoxModule, DxTextBoxModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { CountryCodeFindFormModule } from "../../../common/findFormAngular/countryCodeFindForm/countryCodeFindForm.module";
import { TipInfoDrilldownModule } from "../../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { LoginIdDetailsComponent } from "./loginIdDetails.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { loginIdDetailsState } from ...;

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        GridModule,
        TipInfoDrilldownModule,
        CountryCodeFindFormModule,
        TipAttachmentBarModule,
        DxCheckBoxModule,
        DxTextBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [
        LoginIdDetailsComponent
    ]
})
class LoginIdDetailsModule {};

export { LoginIdDetailsModule };