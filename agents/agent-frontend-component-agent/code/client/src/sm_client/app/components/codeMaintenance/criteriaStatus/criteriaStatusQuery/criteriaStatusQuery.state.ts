import {Ng2StateDeclaration} from "@uirouter/angular";
import {CriteriaStatusQuery} from './criteriaStatusQuery.component';

export const criteriaStatusQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.criteriastatus.criteriastatusquery",
  url: "/criteriastatusquery",
  component: CriteriaStatusQuery
};