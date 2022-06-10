import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProjectList} from './projectList.component';

export const projectListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.project.projectlist",
  url: "/projectlist",
  component: ProjectList
};
