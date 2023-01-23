import {Ng2StateDeclaration} from "@uirouter/angular";
import {IpMasterRelationList} from './ipMasterRelationList.component';

export const ipMasterRelationListState: Ng2StateDeclaration = { 
  name: "app.ipmasterrelation.ipmasterrelationlist",
  url: "/ipmasterrelationlist",
  component: IpMasterRelationList
};