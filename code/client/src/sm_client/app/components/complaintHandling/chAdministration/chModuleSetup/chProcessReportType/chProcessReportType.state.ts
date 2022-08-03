import {Ng2StateDeclaration} from "@uirouter/angular";
import {ChProcessReportType} from './chProcessReportType.component';

export const chProcessReportTypeState: Ng2StateDeclaration = {
  name: "app.chprocessreporttype",
  url: "/chprocessreporttype",
  component: ChProcessReportType,
  abstract: true
};