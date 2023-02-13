import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { samplingState } from './sampling.state';
import { Sampling } from './sampling.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';
import { AutomaticSamplingModule } from './automaticSampling/automaticSampling.module';
import { GeneralModule } from './general/general.module';


@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    AutomaticSamplingModule,
    GeneralModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        samplingState
      ]
    }),
  ],
  declarations: [Sampling]
})
class SamplingModule { }

export { SamplingModule };
