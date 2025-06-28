import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProjectFormView} from './projectFormView.component';

export const projectFormViewState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.project.projectformview",
  url: "/projectformview",
  component: ProjectFormView
};