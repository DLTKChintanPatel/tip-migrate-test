import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { CaTypeActivation } from "./activation.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { caTypeActivationState } from ...;
import { ReassigneeFindFormModule } from "../../../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { NotificationTemplateFindFormModule } from "../../../../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import { LoginIdFindFormModule } from "../../../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    LoginIdFindFormModule,
    ReassigneeFindFormModule,
    NotificationTemplateFindFormModule,
    TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [ CaTypeActivation ],
  
})
class CaTypeActivationModule { }

export { CaTypeActivationModule };
