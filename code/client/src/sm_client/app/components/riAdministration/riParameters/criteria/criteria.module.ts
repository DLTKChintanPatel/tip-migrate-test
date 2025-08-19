import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
// MIGRATION: State files will be converted to Angular Router routes
// import { criteriaState } from ...;
import { Criteria } from './criteria.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";import { ReassigneeFindFormModule } from '../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module';


@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    CommonModule,
    TipAttributeDirectivesModule,
    ReassigneeFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [Criteria]
})
class CriteriaModule { }

export { CriteriaModule };
