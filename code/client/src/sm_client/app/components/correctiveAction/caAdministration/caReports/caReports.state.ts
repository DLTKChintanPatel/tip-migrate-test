import {Ng2StateDeclaration} from "@uirouter/angular";
import {CaReports} from './caReports.component';

export const caReportsState: Ng2StateDeclaration = {
  name: "app.careports",
  url: "/careports",
  component: CaReports,
  abstract: true
};
