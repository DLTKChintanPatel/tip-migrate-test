import {Ng2StateDeclaration} from "@uirouter/angular";
import {AmAuditTypeList} from './amAuditTypeList.component';

export const amAuditTypeListState: Ng2StateDeclaration = { 
  name: "app.amaudittypetocommonrelation.amaudittypelist",
  url: "/amaudittypelist",
  component: AmAuditTypeList
};