import {Ng2StateDeclaration} from "@uirouter/angular";
import {RiPriorityByProject} from './riPriorityByProject.component';

export const riPriorityByProjectState: Ng2StateDeclaration = { 
  name: "app.riprioritybyproject",
  url: "/riprioritybyproject",
  component: RiPriorityByProject,
  abstract: true
};