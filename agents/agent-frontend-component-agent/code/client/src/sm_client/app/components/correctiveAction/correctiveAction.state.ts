import {Ng2StateDeclaration} from "@uirouter/angular";
import { CorrectiveActionComponent } from "./correctiveAction.component";

export const correctiveActionState: Ng2StateDeclaration = {
  name: "app.correctiveaction",
  url: "/correctiveaction",
  component: CorrectiveActionComponent,
  abstract: true
};