import {Ng2StateDeclaration} from "@uirouter/angular";
import { CaCauseCorrectiveActionComponent } from "./caCauseCorrectiveAction.component";

export const caCauseCorrectiveActionState: Ng2StateDeclaration = {
  name: "app.correctiveaction.cacausecorrectiveaction",
  url: "/cacausecorrectiveaction",
  component: CaCauseCorrectiveActionComponent,
  params: {
    "caTaskPlanSaved":	null,
    "autoDisplayPopup82": false,
  }
};