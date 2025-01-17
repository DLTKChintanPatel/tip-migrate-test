import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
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
		TipTrimSpaceModule,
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
