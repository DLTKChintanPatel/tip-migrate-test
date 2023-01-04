import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { defectLocationFormViewState } from './defectLocationFormView.state';
import { DefectLocationFormView } from './defectLocationFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        defectLocationFormViewState
      ]
    }),
  ],
  declarations: [DefectLocationFormView]
})
class DefectLocationFormViewModule { }

export { DefectLocationFormViewModule };
