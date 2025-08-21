import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { CmTypeIntegrationComponent } from "./cmTypeIntegration.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CmTypeIntegrationIntegrationModule } from "./cmTypeIntegrationIntegration/cmTypeIntegrationIntegration.module";
import { CmTypeModuleIntegrationModule } from './cmTypeModuleIntegration/cmTypeModuleIntegration.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        CmTypeIntegrationIntegrationModule,
        CmTypeModuleIntegrationModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        CmTypeIntegrationComponent
    ],
})
@NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class CmTypeIntegrationModule { }

export { CmTypeIntegrationModule };
