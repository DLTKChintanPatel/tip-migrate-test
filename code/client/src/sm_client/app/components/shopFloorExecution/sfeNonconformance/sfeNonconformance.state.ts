import { Ng2StateDeclaration } from "@uirouter/angular";
import { NonconformanceComponent } from "../../nonconformance/nonconformance.component";

export const sfeNonConformanceState: Ng2StateDeclaration = {
  name: 'app.shopfloorexecution.sfenonconformance',
  url:  '/sfenonconformance',
  component: NonconformanceComponent,
};