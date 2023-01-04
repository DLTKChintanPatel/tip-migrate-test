import {Ng2StateDeclaration} from "@uirouter/angular";
import {FederalSupplyCodeList} from './federalSupplyCodeList.component';

export const federalSupplyCodeListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.federalsupplycode.federalsupplycodelist",
  url: "/federalsupplycodelist",
  component: FederalSupplyCodeList
};