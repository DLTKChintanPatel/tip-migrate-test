import {Ng2StateDeclaration} from "@uirouter/angular";
import {TmTrainingType} from './tmTrainingType.component';

export const tmTrainingTypeState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.tmtrainingtype",
  url: "/tmtrainingtype",
  component: TmTrainingType,
  abstract: true
};