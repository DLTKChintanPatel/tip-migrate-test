import {Ng2StateDeclaration} from "@uirouter/angular";
import {IndustrialSecurityClassification} from './industrialSecurityClassification.component';

export const industrialSecurityClassificationState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.industrialsecurityclassification",
  url: "/industrialsecurityclassification",
  component: IndustrialSecurityClassification,
  abstract: true
};