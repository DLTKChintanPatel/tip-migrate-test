import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { IpCommonCriteriaListModule } from "./ipCommonCriteriaList/ipCommonCriteriaList.module";
import { IpcommoncriteriadetailModule } from "./ipCommonCriteriaDetail/ipCommonCriteriaDetail.module";
import { IpcommoncriteriareviewModule } from './ipCommonCriteriaReview/ipCommonCriteriaReview.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { IpCommonCriteria } from './ipCommonCriteria.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        IpCommonCriteriaListModule,
        IpcommoncriteriadetailModule,
        IpcommoncriteriareviewModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
  }
]),
        IpCommonCriteria
    ],
})
class IpCommonCriteriaModule { }

export { IpCommonCriteriaModule };
