import { Ng2StateDeclaration } from "@uirouter/angular";
import { NcDispositionComponent } from "../../../nonconformance/ncDisposition/ncDisposition.component";

export const sfeNcDispositionState: Ng2StateDeclaration = {
  name: 'app.shopfloorexecution.sfenonconformance.sfencdisposition',
  url:  '/sfencdisposition',
  component: NcDispositionComponent,
};