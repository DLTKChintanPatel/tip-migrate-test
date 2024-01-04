import {Ng2StateDeclaration} from "@uirouter/angular";
import { ChClosureComponent } from "./chClosure.component";
export const chClosureState: Ng2StateDeclaration = {
  name: "app.complainthandling.chclosure",
  url: "/chclosure",
  component: ChClosureComponent,
  params: {
    "autoDisplayPopup83": false,
  }
};