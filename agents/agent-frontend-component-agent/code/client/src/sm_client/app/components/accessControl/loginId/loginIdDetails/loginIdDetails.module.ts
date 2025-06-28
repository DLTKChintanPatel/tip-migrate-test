import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule, DxTextBoxModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { CountryCodeFindFormModule } from "../../../common/findFormAngular/countryCodeFindForm/countryCodeFindForm.module";
import { TipInfoDrilldownModule } from "../../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { LoginIdDetailsComponent } from "./loginIdDetails.component";
import { loginIdDetailsState } from "./loginIdDetails.state";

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
        UIRouterModule.forChild({
            states: [
                loginIdDetailsState
            ]
          }),
    ],
    declarations: [
        LoginIdDetailsComponent
    ]
})
class LoginIdDetailsModule {};

export { LoginIdDetailsModule };