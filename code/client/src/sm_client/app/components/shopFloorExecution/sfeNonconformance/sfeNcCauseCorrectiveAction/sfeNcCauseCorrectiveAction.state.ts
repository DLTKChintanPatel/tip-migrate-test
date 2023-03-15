import { Ng2StateDeclaration } from "@uirouter/angular";
import { NcCauseCorrectiveActionComponent } from "../../../nonconformance/ncCauseCorrectiveAction/ncCauseCorrectiveAction.component";

export const sfeNcCauseCorrectiveActionState: Ng2StateDeclaration = {
  name: 'app.shopfloorexecution.sfenonconformance.sfenccausecorrectiveaction',
  url:  '/sfenccausecorrectiveaction',
  component: NcCauseCorrectiveActionComponent,
};