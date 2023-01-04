import {Ng2StateDeclaration} from "@uirouter/angular";
import {CriteriaClassificationList} from './criteriaClassificationList.component';

export const CriteriaClassificationListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.criteriaclassification.criteriaclassificationlist",
  url: "/criteriaclassificationlist",
  component: CriteriaClassificationList
}