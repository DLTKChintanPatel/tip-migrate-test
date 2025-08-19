import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { ReassigneeFindFormModule } from "../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { NotificationTemplateFindFormModule } from "../../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import { DmTypeActivation }  from './dmTypeActivation.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { dmTypeActivationState } from ...;
import { BrowserModule } from "@angular/platform-browser";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    BrowserModule,
    NotificationTemplateFindFormModule,
    ReassigneeFindFormModule,
    TipAttributeDirectivesModule,
    TipDateFieldModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [ DmTypeActivation ],
  
})
class DmTypeActivationModule { }

export { DmTypeActivationModule };
