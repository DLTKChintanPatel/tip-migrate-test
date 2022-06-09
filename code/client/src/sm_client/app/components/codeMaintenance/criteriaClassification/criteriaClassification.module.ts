import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CriteriaClassification } from "./criteriaClassification.component";
import { CriteriaClassificationState} from './criteriaClassification.state';
import { CriteriaClassificationFormViewModule } from "../criteriaClassification/criteriaClassificationFormView/criteriaClassificationFormView.module";
import { CriteriaClassificationListModule } from "../criteriaClassification/criteriaClassificationList/criteriaClassificationList.module";
import { CriteriaClassificationQueryModule } from "../criteriaClassification/criteriaClassificationQuery/criteriaClassificationQuery.module";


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