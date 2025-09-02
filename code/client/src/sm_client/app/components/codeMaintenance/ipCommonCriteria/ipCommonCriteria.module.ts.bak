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
import { IpCommonCriteriaQueryModule } from "./ipCommonCriteriaQuery/ipCommonCriteriaQuery.module";
import { IpCommonCriteriaListModule } from "./ipCommonCriteriaList/ipCommonCriteriaList.module";
import { IpCommonCriteriaDetailModule } from "./ipCommonCriteriaDetail/ipCommonCriteriaDetail.module";
import { IpCommonCriteriaReviewModule } from './ipCommonCriteriaReview/ipCommonCriteriaReview.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        IpCommonCriteriaQueryModule,
        IpCommonCriteriaListModule,
        IpCommonCriteriaDetailModule,
        IpCommonCriteriaReviewModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./ipCommonCriteria').then(m => m.IpCommonCriteriaQueryModule)
  }
]),
        IpCommonCriteria
    ],
})
class IpCommonCriteriaModule { }

export { IpCommonCriteriaModule };
