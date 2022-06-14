import {Ng2StateDeclaration} from "@uirouter/angular";
import {TaskCodeFormView} from './taskCodeFormView.component';

export const TaskCodeFormViewState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.taskcode.taskcodeformview",
  url: "/taskcodeformview",
  component: TaskCodeFormView
}