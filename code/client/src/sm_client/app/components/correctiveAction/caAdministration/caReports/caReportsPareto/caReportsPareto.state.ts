import {Ng2StateDeclaration} from "@uirouter/angular";
import {CaReportsPareto} from './caReportsPareto.component';

export const caReportsParetoState: Ng2StateDeclaration = {
  name: "app.careports.careportspareto",
  url: "/careportspareto",
  component: CaReportsPareto
};
