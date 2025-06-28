import {Ng2StateDeclaration} from "@uirouter/angular";
import {CriteriaStatusList} from './criteriaStatusList.component';

export const criteriaStatusListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.criteriastatus.criteriastatuslist",
  url: "/criteriastatuslist",
  component: CriteriaStatusList
};