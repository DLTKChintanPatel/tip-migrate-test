import {Ng2StateDeclaration} from "@uirouter/angular";
import { ChCauseCorrectiveActionComponent } from "./chCauseCorrectiveAction.component";
export const chCauseCorrectiveActionState: Ng2StateDeclaration = {
  name: "app.complainthandling.chcausecorrectiveaction",
  url: "/chcausecorrectiveaction",
  component: ChCauseCorrectiveActionComponent,
  params: {
    "autoDisplayPopup83": false,
  }
};