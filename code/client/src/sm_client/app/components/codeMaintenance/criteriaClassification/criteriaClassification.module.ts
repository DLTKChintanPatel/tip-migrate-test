import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { CriteriaClassification } from "./criteriaClassification.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import { CriteriaClassificationState} from './criteriaClassification.state';
import { CriteriaClassificationFormViewModule } from "../criteriaClassification/criteriaClassificationFormView/criteriaClassificationFormView.module";
import { CriteriaClassificationListModule } from "../criteriaClassification/criteriaClassificationList/criteriaClassificationList.module";
import { CriteriaClassificationQueryModule } from "../criteriaClassification/criteriaClassificationQuery/criteriaClassificationQuery.module";


@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        CriteriaClassificationFormViewModule,CriteriaClassificationListModule,
    CriteriaClassificationQueryModule
  ],
  declarations: [ CriteriaClassification ],
  
})

class CriteriaClassificationModule { }

export { CriteriaClassificationModule };