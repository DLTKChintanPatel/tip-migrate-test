import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProcessToCommonRelationList} from './amProcessToCommonRelationList.component';

export const amProcessToCommonRelationListState: Ng2StateDeclaration = {
  name: "app.amprocesstocommonrelation.amprocesscodelist",
  url: "/amprocesscodelist",
  component: ProcessToCommonRelationList
};