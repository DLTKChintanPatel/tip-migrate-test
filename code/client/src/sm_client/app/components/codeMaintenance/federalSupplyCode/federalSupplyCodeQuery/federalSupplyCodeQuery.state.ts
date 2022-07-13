import {Ng2StateDeclaration} from "@uirouter/angular";
import {FederalSupplyCodeQuery} from './federalSupplyCodeQuery.component';

export const federalSupplyCodeQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.federalsupplycode.federalsupplycodequery",
  url: "/federalsupplycodequery",
  component: FederalSupplyCodeQuery
};