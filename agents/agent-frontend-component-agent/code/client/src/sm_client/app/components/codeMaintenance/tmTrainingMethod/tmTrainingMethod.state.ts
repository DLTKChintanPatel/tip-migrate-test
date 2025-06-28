import {Ng2StateDeclaration} from "@uirouter/angular";
import {TmTrainingMethod} from './tmTrainingMethod.component';

export const tmTrainingMethodState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.tmtrainingmethod",
  url: "/tmtrainingmethod",
  component: TmTrainingMethod,
  abstract: true
};