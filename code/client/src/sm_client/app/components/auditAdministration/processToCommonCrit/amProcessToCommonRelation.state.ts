import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProcessToCommonRelation} from './amProcessToCommonRelation.component';

export const amProcessToCommonRelationState: Ng2StateDeclaration = {
  name: "app.amprocesstocommonrelation",
  url: "/amprocesstocommonrelation",
  component: ProcessToCommonRelation,
  abstract: true
};