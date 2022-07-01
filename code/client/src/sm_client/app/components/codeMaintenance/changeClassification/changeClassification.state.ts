import {Ng2StateDeclaration} from "@uirouter/angular";
import {ChangeClassification} from './changeClassification.component';

export const changeClassificationState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.changeclassification",
  url: "/changeclassification",
  component: ChangeClassification,
  abstract: true
};