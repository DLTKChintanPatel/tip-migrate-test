import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProcessToCommonRelationList} from './processToCommonRelationList.component';

export const processToCommonRelationListState: Ng2StateDeclaration = { 
  name: "app.processtocommonrelation.processtocommonrelationlist",
  url: "/processtocommonrelationlist",
  component: ProcessToCommonRelationList
};