import {Ng2StateDeclaration} from "@uirouter/angular";
import { SfeInstructionsComponent } from "./sfeInstructions.component";

export const sfeInstructionsState: Ng2StateDeclaration = {
  name: "app.shopfloorexecution.sfeinstructions",
  url: "/sfeinstructions",
  component: SfeInstructionsComponent,
};