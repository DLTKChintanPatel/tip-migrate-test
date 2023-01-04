import {Ng2StateDeclaration} from "@uirouter/angular";
import {TaskCodeList} from './taskCodeList.component';

export const TaskCodeListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.taskcode.taskcodelist",
  url: "/taskcodelist",
  component: TaskCodeList
}