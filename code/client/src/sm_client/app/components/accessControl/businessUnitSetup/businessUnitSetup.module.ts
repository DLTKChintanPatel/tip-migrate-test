import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { BusinessUnitCronSchedularModule } from "./businessUnitCronSchedular/businessUnitCronSchedular.module";
import { BusinessUnitIntegrationModule } from "./businessUnitIntegration/businessUnitIntegration.module";
import { BusinessUnitInterfaceModule } from "./businessUnitInterface/businessUnitInterface.module";
import { BusinessUnitListModule } from "./businessUnitList/businessUnitList.module";
import { BusinessUnitSetupComponent } from "./businessUnitSetup.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { BusinessUnitSetupDetailsModule } from "./businessUnitSetupDetails/businessUnitSetupDetails.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        GridModule,
        TipAttachmentBarModule,
        BusinessUnitActivationModule,
        BusinessUnitIntegrationModule,
        BusinessUnitListModule,
        BusinessUnitSetupDetailsModule,
        BusinessUnitCronSchedularModule,
        BusinessUnitInterfaceModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./businessUnitActivationModule').then(m => m.BusinessUnitCronSchedularModule)
  }
]),
        BusinessUnitSetupComponent
    ],
})

export class BusinessUnitSetupModule {};