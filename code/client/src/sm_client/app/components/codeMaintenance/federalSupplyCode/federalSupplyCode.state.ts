import {Ng2StateDeclaration} from "@uirouter/angular";
import {FederalSupplyCode} from './federalSupplyCode.component';

export const federalSupplyCodeState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.federalsupplycode",
  url: "/federalsupplycode",
  component: FederalSupplyCode,
  abstract: true
};