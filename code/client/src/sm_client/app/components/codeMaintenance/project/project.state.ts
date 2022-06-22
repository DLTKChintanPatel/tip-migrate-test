import {Ng2StateDeclaration} from "@uirouter/angular";
import { Project }  from './project.component';

export const projectState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.project",
  url: "/project",
  component: Project,
  abstract: true
};