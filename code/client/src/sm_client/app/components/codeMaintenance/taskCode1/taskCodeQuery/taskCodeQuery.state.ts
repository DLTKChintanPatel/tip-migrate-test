import {Ng2StateDeclaration} from "@uirouter/angular";
import {TaskCodeQuery} from './taskCodeQuery.component';

export const TaskCodeQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.taskcode.taskcodequery",
  url: "/taskcodequery",
  component: TaskCodeQuery
};