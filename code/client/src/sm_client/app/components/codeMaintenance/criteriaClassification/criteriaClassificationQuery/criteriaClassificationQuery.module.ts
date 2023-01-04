import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CriteriaClassificationQueryState } from './criteriaClassificationQuery.state';
import { CriteriaClassificationQuery } from './criteriaClassificationQuery.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common'; 
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";

@NgModule({
  imports: [
    FormsModule,
    DxCheckBoxModule,
    CommonModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        CriteriaClassificationQueryState
      ]
    }),
  ],
  declarations: [CriteriaClassificationQuery]
})

class CriteriaClassificationQueryModule { }

export { CriteriaClassificationQueryModule };