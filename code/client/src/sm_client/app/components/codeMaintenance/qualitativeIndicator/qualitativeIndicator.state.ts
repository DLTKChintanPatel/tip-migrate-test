import {Ng2StateDeclaration} from "@uirouter/angular";
import {QualitativeIndicator} from './qualitativeIndicator.component';

export const qualitativeIndicatorState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.qualitativeindicator",
  url: "/qualitativeindicator",
  component: QualitativeIndicator,
  abstract: true
};