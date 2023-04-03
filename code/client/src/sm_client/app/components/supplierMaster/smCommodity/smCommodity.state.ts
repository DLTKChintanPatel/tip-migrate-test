import { Ng2StateDeclaration } from "@uirouter/angular";
import { SmCommodityComponent } from './smCommodity.component';

export const smCommodityState: Ng2StateDeclaration = {
  name: "app.suppliermaster.smcommodity",
  url: "/smcommodity",
  component: SmCommodityComponent
};