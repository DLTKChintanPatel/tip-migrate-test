import { Ng2StateDeclaration } from "@uirouter/angular";
import { NcClosureComponent } from "../../../nonconformance/ncClosure/ncClosure.component";

export const sfeNcClosureState: Ng2StateDeclaration = {
  name: 'app.shopfloorexecution.sfenonconformance.sfencclosure',
  url:  '/sfencclosure',
  component: NcClosureComponent,
};