import {Ng2StateDeclaration} from "@uirouter/angular";
import {SpecificCriteriaQuery} from './specificCriteriaQuery.component';

export const specificCriteriaQueryState: Ng2StateDeclaration = { 
  name: "app.specificcriteria.specificcriteriaquery",
  url: "/specificcriteriaquery",
  component: SpecificCriteriaQuery
};