import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from "devextreme-angular";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { NotificationTemplateFindFormModule } from "src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { ChActivationComponent } from "./chActivation.component";
import { chActivationState } from "./chActivation.state";
import { CommonModule } from '@angular/common'; 
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        DxCheckBoxModule,
        LoginIdFindFormModule,
        ReassigneeFindFormModule,
        NotificationTemplateFindFormModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                chActivationState
            ],
        }),
    ],
    declarations: [ChActivationComponent]
})

class ChActivationModule {  }

export { ChActivationModule };