import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { EmailIntegrationSmtpConfigurationComponent } from "./emailntegrationSmtpConfiguration.component";
import { emailIntegrationSmtpConfigurationState } from "./emailntegrationSmtpConfiguration.state";




@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        LoginIdFindFormModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                emailIntegrationSmtpConfigurationState
            ]
        }),
    ],
    declarations: [ EmailIntegrationSmtpConfigurationComponent ]
})

export class EmailIntegrationSmtpConfigurationModule {};