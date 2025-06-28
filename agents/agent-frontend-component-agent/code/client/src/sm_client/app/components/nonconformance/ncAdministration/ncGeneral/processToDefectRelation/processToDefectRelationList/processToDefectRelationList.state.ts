import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProcessToDefectRelationList} from './processToDefectRelationList.component';

export const processToDefectRelationListState: Ng2StateDeclaration = { 
  name: "app.processtodefectrelation.processtodefectrelationlist",
  url: "/processtodefectrelationlist",
  component: ProcessToDefectRelationList
};