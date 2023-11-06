import {Ng2StateDeclaration} from "@uirouter/angular";
import { NcClosureComponent } from "./ncClosure.component";

export const NcClosureState: Ng2StateDeclaration = {
  name: "app.nonconformance.ncclosure",
  url: "/ncclosure",
  component: NcClosureComponent,
  params: {
    "reverse":           false,
    "currentNumber":     null,
    "validationMessage": null,
    "autoDisplayPopup84": false,
  }
};