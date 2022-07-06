import {Ng2StateDeclaration} from "@uirouter/angular";
import {AssetClassificationQuery} from './assetClassificationQuery.component';

export const assetClassificationQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.assetclassification.assetclassificationquery",
  url: "/assetclassificationquery",
  component: AssetClassificationQuery
};