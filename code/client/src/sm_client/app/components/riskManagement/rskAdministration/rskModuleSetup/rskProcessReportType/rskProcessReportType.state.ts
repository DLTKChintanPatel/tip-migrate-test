import {Ng2StateDeclaration} from "@uirouter/angular";
import {RskProcessReportType} from './rskProcessReportType.component';

export const rskProcessReportTypeState: Ng2StateDeclaration = { 
  name: "app.rskprocessreporttype",
  url: "/rskprocessreporttype",
  component: RskProcessReportType,
  abstract: true
};