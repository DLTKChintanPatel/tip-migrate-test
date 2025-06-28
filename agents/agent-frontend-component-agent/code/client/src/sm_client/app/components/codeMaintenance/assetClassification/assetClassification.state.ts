import {Ng2StateDeclaration} from "@uirouter/angular";
import {AssetClassification} from './assetClassification.component';

export const assetClassificationState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.assetclassification",
  url: "/assetclassification",
  component: AssetClassification,
  abstract: true
};