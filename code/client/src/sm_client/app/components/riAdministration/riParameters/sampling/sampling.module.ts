import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
// MIGRATION: State files will be converted to Angular Router routes
// import { samplingState } from ...;
import { Sampling } from './sampling.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";import { AutomaticSamplingModule } from './automaticSampling/automaticSampling.module';
import { GeneralModule } from './general/general.module';


@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    AutomaticSamplingModule,
    GeneralModule,
    TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [Sampling]
})
class SamplingModule { }

export { SamplingModule };
