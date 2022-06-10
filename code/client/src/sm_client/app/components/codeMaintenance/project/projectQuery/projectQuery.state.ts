import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProjectQuery} from './projectQuery.component';

export const projectQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.project.projectquery",
  url: "/projectquery",
  component: ProjectQuery
};