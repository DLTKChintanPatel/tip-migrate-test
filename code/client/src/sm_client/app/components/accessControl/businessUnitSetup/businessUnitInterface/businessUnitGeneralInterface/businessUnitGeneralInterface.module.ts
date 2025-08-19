import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { NotificationTemplateFindFormModule } from "src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import { SecurityGroupFindFormModule } from "src/sm_client/app/components/common/findFormAngular/securityGroupFindForm/securityGroupFindForm.module";
import { BusinessUnitGeneralInterfaceComponent } from "./businessUnitGeneralInterface.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { businessUnitGeneralInterfaceState } from ...;



@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        SecurityGroupFindFormModule,
        NotificationTemplateFindFormModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [BusinessUnitGeneralInterfaceComponent]
    
})
export class BusinessUnitGeneralInterfaceModule {};