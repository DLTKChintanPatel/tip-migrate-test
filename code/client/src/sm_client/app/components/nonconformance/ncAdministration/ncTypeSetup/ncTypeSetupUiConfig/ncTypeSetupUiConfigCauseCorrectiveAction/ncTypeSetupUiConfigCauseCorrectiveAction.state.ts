import { Ng2StateDeclaration } from "@uirouter/angular";
import { NcCauseCorrectiveActionComponent } from 'src/sm_client/app/components/nonconformance/ncCauseCorrectiveAction/ncCauseCorrectiveAction.component';

export const ncTypeSetupUiConfigCauseCorrectiveActionState: Ng2StateDeclaration = { 
  name: "app.nctypesetup.nctypesetupuiconfig.causecorrectiveaction",
  url: "/causecorrectiveaction",
  component: NcCauseCorrectiveActionComponent,
};