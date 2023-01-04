import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProcessToCommonRelationQuery} from './amProcessToCommonRelationQuery.component';

export const amProcessToCommonRelationQueryState: Ng2StateDeclaration = {
  name: "app.amprocesstocommonrelation.amprocessquery",
  url: "/amprocessquery",
  component: ProcessToCommonRelationQuery
};