import {Ng2StateDeclaration} from "@uirouter/angular";
import {NcProcessReportType} from './ncProcessReportType.component';

export const ncProcessReportTypeState: Ng2StateDeclaration = {
  name: "app.ncprocessreporttype",
  url: "/ncprocessreporttype",
  component: NcProcessReportType,
  abstract: true
};