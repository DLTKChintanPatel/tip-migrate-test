import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProjectToPlanApprovalRelationList} from './projectToPlanApprovalRelationList.component';

export const projectToPlanApprovalRelationListState: Ng2StateDeclaration = { 
  name: "app.masterdata.projecttoplanapprovalrelation.projecttoplanapprovalrelationlist",
  url: "/projecttoplanapprovalrelationlist",
  component: ProjectToPlanApprovalRelationList
};