import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { gtProcessPmResultState } from './gtProcessPmResult.state';
import { GtProcessPmResult } from './gtProcessPmResult.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';


@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        gtProcessPmResultState
      ]
    }),
  ],
  declarations: [GtProcessPmResult]
})
class GtProcessPmResultModule { }

export { GtProcessPmResultModule };
