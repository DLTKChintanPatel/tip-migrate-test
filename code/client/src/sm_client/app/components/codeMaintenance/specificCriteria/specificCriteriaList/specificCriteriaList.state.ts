import {Ng2StateDeclaration} from "@uirouter/angular";
import {SpecificCriteriaList} from './specificCriteriaList.component';

export const specificCriteriaListState: Ng2StateDeclaration = { 
  name: "app.specificcriteria.specificcriterialist",
  url: "/specificcriterialist",
  component: SpecificCriteriaList
};