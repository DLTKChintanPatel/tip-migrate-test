import {Ng2StateDeclaration} from "@uirouter/angular";
import {FederalSupplyClassificationList} from './federalSupplyClassificationList.component';

export const federalSupplyClassificationListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.federalsupplyclassification.federalsupplyclassificationlist",
  url: "/federalsupplyclassificationlist",
  component: FederalSupplyClassificationList
};