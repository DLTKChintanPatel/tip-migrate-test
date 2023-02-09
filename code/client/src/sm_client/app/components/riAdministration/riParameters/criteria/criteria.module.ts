import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { criteriaState } from './criteria.state';
import { Criteria } from './criteria.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';
import { ReassigneeFindFormModule } from '../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module';


@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    TipAttributeDirectivesModule,
    ReassigneeFindFormModule,
    UIRouterModule.forChild({
      states: [
        criteriaState
      ]
    }),
  ],
  declarations: [Criteria]
})
class CriteriaModule { }

export { CriteriaModule };
