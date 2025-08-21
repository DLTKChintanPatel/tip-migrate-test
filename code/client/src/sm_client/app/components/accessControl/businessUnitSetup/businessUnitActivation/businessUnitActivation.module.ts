import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { NotificationTemplateFindFormModule } from "../../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import { ReassigneeFindFormModule } from "../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { BusinessUnitActivationComponent } from "./businessUnitActivation.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { LoginIdFindFormModule } from '../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        ReassigneeFindFormModule,
        NotificationTemplateFindFormModule,
        TipAttributeDirectivesModule,
        LoginIdFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ BusinessUnitActivationComponent ],})

export class BusinessUnitActivationModule {};