'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { TaskCode } from './taskCode.component'

export const TaskCodeState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.taskcode",
  url: "/taskcode",
  component: TaskCode,
  abstract: true
};