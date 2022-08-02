import {Ng2StateDeclaration} from "@uirouter/angular";
import {AmSpecificCriteriaList} from './amSpecificCriteriaList.component';

export const amSpecificCriteriaListState: Ng2StateDeclaration = { 
  name: "app.amspecificcriteria.amspecificcriterialist",
  url: "/amspecificcriterialist",
  component: AmSpecificCriteriaList
};