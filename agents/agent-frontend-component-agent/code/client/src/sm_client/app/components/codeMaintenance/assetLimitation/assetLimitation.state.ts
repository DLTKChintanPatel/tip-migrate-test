import {Ng2StateDeclaration} from "@uirouter/angular";
import {AssetLimitation} from './assetLimitation.component';

export const assetLimitationState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.assetlimitation",
  url: "/assetlimitation",
  component: AssetLimitation,
  abstract: true
};