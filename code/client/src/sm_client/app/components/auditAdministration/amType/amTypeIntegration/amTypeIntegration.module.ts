import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CommonModule } from "@angular/common";
// RouterModule already imported from @angular/router above

@NgModule({
    imports: [
        CommonModule,
        TipAttributeDirectivesModule,
        FormsModule,
        TipTrimSpaceModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./amTypeIntegration.component').then(m => m., )
  }
]),
        AmTypeIntegrationComponent
    ],
})
class AmTypeIntegrationModule {};

export { AmTypeIntegrationModule };