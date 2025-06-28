import { Ng2StateDeclaration } from "@uirouter/angular";
import { CmClosureComponent } from "./cmClosure.component";

export const cmClosureState: Ng2StateDeclaration = {
    name: "app.changemanagement.cmclosure",
    url: "/cmclosure",
    component: CmClosureComponent
  };