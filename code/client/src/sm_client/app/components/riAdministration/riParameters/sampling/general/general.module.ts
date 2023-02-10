import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { generalState } from './general.state';
import { General } from './general.component';
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';


@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        generalState
      ]
    }),
  ],
  declarations: [General]
})
class GeneralModule { }

export { GeneralModule };
