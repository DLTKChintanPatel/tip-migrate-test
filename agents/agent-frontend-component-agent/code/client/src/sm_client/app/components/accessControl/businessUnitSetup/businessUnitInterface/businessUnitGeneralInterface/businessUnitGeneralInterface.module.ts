import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { NotificationTemplateFindFormModule } from "src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import { SecurityGroupFindFormModule } from "src/sm_client/app/components/common/findFormAngular/securityGroupFindForm/securityGroupFindForm.module";
import { BusinessUnitGeneralInterfaceComponent } from "./businessUnitGeneralInterface.component";
import { businessUnitGeneralInterfaceState } from "./businessUnitGeneralInterface.state";



@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        SecurityGroupFindFormModule,
        NotificationTemplateFindFormModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                businessUnitGeneralInterfaceState
            ]
        }),
    ],
    declarations: [BusinessUnitGeneralInterfaceComponent]
    
})
export class BusinessUnitGeneralInterfaceModule {};