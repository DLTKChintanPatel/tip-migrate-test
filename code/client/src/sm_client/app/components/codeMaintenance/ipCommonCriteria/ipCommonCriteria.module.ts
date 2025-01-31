import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ipCommonCriteriaState } from "./ipCommonCriteria.state";
import { IpCommonCriteria } from "./ipCommonCriteria.component";
import { IpCommonCriteriaQueryModule } from "./ipCommonCriteriaQuery/ipCommonCriteriaQuery.module";
import { IpCommonCriteriaListModule } from "./ipCommonCriteriaList/ipCommonCriteriaList.module";
import { IpCommonCriteriaDetailModule } from "./ipCommonCriteriaDetail/ipCommonCriteriaDetail.module";
import { IpCommonCriteriaReviewModule } from "./ipCommonCriteriaReview/ipCommonCriteriaReview.module";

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
    UIRouterModule.forChild({
      states: [
        ipCommonCriteriaState
      ]
    }),
  ],
  declarations: [IpCommonCriteria]
})
class IpCommonCriteriaModule { }

export { IpCommonCriteriaModule };
