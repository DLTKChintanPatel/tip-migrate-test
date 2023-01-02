import {Ng2StateDeclaration} from "@uirouter/angular";
import {GtReprintReceipts} from './gtReprintReceipts.component';

export const gtReprintReceiptsState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.gtreprintreceipts",
  url: "/gtreprintreceipts",
  component: GtReprintReceipts
};