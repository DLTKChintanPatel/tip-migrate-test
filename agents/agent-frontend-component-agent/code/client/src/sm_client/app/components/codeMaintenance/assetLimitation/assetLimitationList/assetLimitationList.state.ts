import {Ng2StateDeclaration} from "@uirouter/angular";
import {AssetLimitationList} from './assetLimitationList.component';

export const assetLimitationListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.assetlimitation.assetlimitationlist",
  url: "/assetlimitationlist",
  component: AssetLimitationList
};