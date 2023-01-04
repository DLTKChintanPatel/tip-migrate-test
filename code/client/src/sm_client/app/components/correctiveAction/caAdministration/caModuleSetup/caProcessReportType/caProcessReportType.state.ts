import {Ng2StateDeclaration} from "@uirouter/angular";
import {CaProcessReportType} from './caProcessReportType.component';

export const caProcessReportTypeState: Ng2StateDeclaration = {
  name: "app.caprocessreporttype",
  url: "/caprocessreporttype",
  component: CaProcessReportType,
  abstract: true
};