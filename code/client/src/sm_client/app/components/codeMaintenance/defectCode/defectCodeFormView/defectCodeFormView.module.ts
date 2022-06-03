import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { defectCodeFormViewState } from './defectCodeFormView.state';
import { DefectCodeFormView } from './defectCodeFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        defectCodeFormViewState
      ]
    }),
  ],
  declarations: [DefectCodeFormView]
})
class DefectCodeFormViewModule { }

export { DefectCodeFormViewModule };
