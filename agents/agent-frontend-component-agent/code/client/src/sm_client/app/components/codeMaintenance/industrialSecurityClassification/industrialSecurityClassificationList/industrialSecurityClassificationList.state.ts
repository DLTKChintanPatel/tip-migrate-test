import {Ng2StateDeclaration} from "@uirouter/angular";
import {IndustrialSecurityClassificationList} from './industrialSecurityClassificationList.component';

export const industrialSecurityClassificationListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.industrialsecurityclassification.industrialsecurityclassificationlist",
  url: "/industrialsecurityclassificationlist",
  component: IndustrialSecurityClassificationList
};