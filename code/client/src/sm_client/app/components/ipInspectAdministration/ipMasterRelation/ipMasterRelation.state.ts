import {Ng2StateDeclaration} from "@uirouter/angular";
import {IpMasterRelation} from './ipMasterRelation.component';

export const ipMasterRelationState: Ng2StateDeclaration = { 
  name: "app.ipmasterrelation",
  url: "/ipmasterrelation",
  component: IpMasterRelation,
  abstract: true
};