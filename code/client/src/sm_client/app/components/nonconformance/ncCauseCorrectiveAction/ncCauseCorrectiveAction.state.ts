import {Ng2StateDeclaration} from "@uirouter/angular";
import { NcCauseCorrectiveActionComponent } from "./ncCauseCorrectiveAction.component";

export const NcCauseCorrectiveActionState: Ng2StateDeclaration = {
  name: "app.nonconformance.nccausecorrectiveaction",
  url: "/nccausecorrectiveaction",
  component: NcCauseCorrectiveActionComponent,
  params: {
    "reverse":        false,
    "autoDisplayPopup84": false,
    "stateToReturn":        null
  }
};