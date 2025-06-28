import {Ng2StateDeclaration} from "@uirouter/angular";
import {AssetLimitationQuery} from './assetLimitationQuery.component';

export const assetLimitationQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.assetlimitation.assetlimitationquery",
  url: "/assetlimitationquery",
  component: AssetLimitationQuery
};