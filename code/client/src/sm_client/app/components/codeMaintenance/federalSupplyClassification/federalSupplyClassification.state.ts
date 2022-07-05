import {Ng2StateDeclaration} from "@uirouter/angular";
import {FederalSupplyClassification} from './federalSupplyClassification.component';

export const federalSupplyClassificationState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.federalsupplyclassification",
  url: "/federalsupplyclassification",
  component: FederalSupplyClassification,
  abstract: true
};