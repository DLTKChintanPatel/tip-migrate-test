import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { CriteriaClassification } from "./criteriaClassification.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import { CriteriaClassificationState} from [state file];
import { CriteriaClassificationFormViewModule } from "../criteriaClassification/criteriaClassificationFormView/criteriaClassificationFormView.module";
import { CriteriaClassificationListModule } from "../criteriaClassification/criteriaClassificationList/criteriaClassificationList.module";
import { CriteriaClassificationQueryModule } from './criteriaClassificationQuery/criteriaClassificationQuery.module';

@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,

        CriteriaClassificationFormViewModule,CriteriaClassificationListModule,
    CriteriaClassificationQueryModule
    ],
  declarations: [ CriteriaClassification ],
  
})

class CriteriaClassificationModule { }

export { CriteriaClassificationModule };