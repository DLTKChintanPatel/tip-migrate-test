import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { automaticSamplingState } from './automaticSampling.state';
import { AutomaticSampling } from './automaticSampling.component';
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';


@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        automaticSamplingState
      ]
    }),
  ],
  declarations: [AutomaticSampling]
})
class AutomaticSamplingModule { }

export { AutomaticSamplingModule };
