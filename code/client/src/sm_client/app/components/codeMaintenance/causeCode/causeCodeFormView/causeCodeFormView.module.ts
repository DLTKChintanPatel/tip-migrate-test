import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { causeCodeFormViewState } from './causeCodeFormView.state';
import { CauseCodeFormView } from './causeCodeFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        causeCodeFormViewState
      ]
    }),
  ],
  declarations: [CauseCodeFormView]
})
class CauseCodeFormViewModule { }

export { CauseCodeFormViewModule };
