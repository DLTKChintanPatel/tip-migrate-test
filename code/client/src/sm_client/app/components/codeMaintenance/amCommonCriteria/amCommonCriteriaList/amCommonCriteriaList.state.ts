import {Ng2StateDeclaration} from "@uirouter/angular";
import {AmCommonCriteriaList} from './amCommonCriteriaList.component';

export const amCommonCriteriaListState: Ng2StateDeclaration = { 
  name: "app.amcommoncriteria.amcommoncriterialist",
  url: "/amcommoncriterialist",
  component: AmCommonCriteriaList
};