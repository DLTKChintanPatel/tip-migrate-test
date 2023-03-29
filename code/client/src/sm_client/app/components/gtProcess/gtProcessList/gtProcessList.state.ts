import {Ng2StateDeclaration} from "@uirouter/angular";
import { GtProcessListComponent } from "./gtProcessList.component";

export const gtProcessListState: Ng2StateDeclaration = { 
  name: "app.gtprocess.gtprocesslist",
  url: "/gtprocesslist",
  component: GtProcessListComponent
};