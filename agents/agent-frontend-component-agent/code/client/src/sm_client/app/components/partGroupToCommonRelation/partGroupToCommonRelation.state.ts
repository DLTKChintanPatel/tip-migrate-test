import {Ng2StateDeclaration} from "@uirouter/angular";
import {PartGroupToCommonRelation} from './partGroupToCommonRelation.component';

export const partGroupToCommonRelationState : Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
  name: "app.partgrouptocommonrelation",
  url: "/partgrouptocommonrelation",
  component: PartGroupToCommonRelation,
  abstract: true
};