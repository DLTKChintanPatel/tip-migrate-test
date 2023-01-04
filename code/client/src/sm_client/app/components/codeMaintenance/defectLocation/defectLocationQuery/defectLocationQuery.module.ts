import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { defectLocationQueryState } from './defectLocationQuery.state';
import { DefectLocationQuery } from './defectLocationQuery.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DxCheckBoxModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        defectLocationQueryState
      ]
    }),
  ],
  declarations: [DefectLocationQuery]
})
class DefectLocationQueryModule { }

export { DefectLocationQueryModule };
