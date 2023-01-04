import {Ng2StateDeclaration} from "@uirouter/angular";
import {AssetClassificationList} from './assetClassificationList.component';

export const assetClassificationListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.assetclassification.assetclassificationlist",
  url: "/assetclassificationlist",
  component: AssetClassificationList
};