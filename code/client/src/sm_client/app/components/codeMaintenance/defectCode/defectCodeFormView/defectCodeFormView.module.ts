import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { defectCodeFormViewState } from './defectCodeFormView.state';
import { DefectCodeFormView } from './defectCodeFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [
    CommonModule,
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
