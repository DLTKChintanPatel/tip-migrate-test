import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CriteriaClassification } from "./criteriaClassification.component";
import { CriteriaClassificationState} from './criteriaClassification.state';
import { CriteriaClassificationFormViewModule } from "../criteriaClassification1/criteriaClassificationFormView/criteriaClassificationFormView.module";
import { CriteriaClassificationListModule } from "../criteriaClassification1/criteriaClassificationList/criteriaClassificationList.module";
import { CriteriaClassificationQueryModule } from "../criteriaClassification1/criteriaClassificationQuery/criteriaClassificationQuery.module";


@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        CriteriaClassificationState
      ]
    }),
    CriteriaClassificationFormViewModule,
    CriteriaClassificationListModule,
    CriteriaClassificationQueryModule
  ],
  declarations: [ CriteriaClassification ],
  entryComponents: []
})

class CriteriaClassificationModule { }

export { CriteriaClassificationModule };