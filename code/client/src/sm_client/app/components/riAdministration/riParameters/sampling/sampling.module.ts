import { FormsModule } from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";
import { AutomaticSamplingModule } from './automaticSampling/automaticSampling.module';
import { GeneralModule } from './general/general.module';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        AutomaticSamplingModule,
        GeneralModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./sampling').then(m => m.AutomaticSamplingModule)
  }
]),
        Sampling
    ],
})
class SamplingModule { }

export { SamplingModule };
