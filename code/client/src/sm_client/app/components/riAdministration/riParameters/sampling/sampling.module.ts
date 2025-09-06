import { FormsModule } from '@angular/forms';
// MIGRATION: UI-Router removed

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";
import { GeneralModule } from './general/general.module';
import { Sampling } from './sampling.component';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        GeneralModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
  }
]),
        Sampling
    ],
})
class SamplingModule { }

export { SamplingModule };
