import {Ng2StateDeclaration} from "@uirouter/angular";
import {FmeProcessReportType} from './fmeProcessReportType.component';

export const fmeProcessReportTypeState: Ng2StateDeclaration = {
  name: "app.fmeprocessreporttype",
  url: "/fmeprocessreporttype",
  component: FmeProcessReportType,
  abstract: true
};