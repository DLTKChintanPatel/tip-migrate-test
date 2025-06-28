import { Ng2StateDeclaration } from "@uirouter/angular";
import { ChCauseCorrectiveActionComponent } from "src/sm_client/app/components/complaintHandling/chCauseCorrectiveAction/chCauseCorrectiveAction.component";

export const chTypeUiConfigCasueCorrectiveActionState: Ng2StateDeclaration = { 
  name: "app.chtype.chtypeuiconfig.causecorrectiveaction",
  url: "/causecorrectiveaction",
  component: ChCauseCorrectiveActionComponent,
};