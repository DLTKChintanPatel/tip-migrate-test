import {Ng2StateDeclaration} from "@uirouter/angular";
import {SnProcessReportType} from './snProcessReportType.component';

export const snProcessReportTypeState: Ng2StateDeclaration = {
  name: "app.snprocreporttype",
  url: "/snprocreporttype",
  component: SnProcessReportType,
  abstract: true
};