import {Ng2StateDeclaration} from "@uirouter/angular";
import {CmProcessReportType} from './cmProcessReportType.component';

export const cmProcessReportTypeState: Ng2StateDeclaration = { 
  name: "app.cmprocessreporttype",
  url: "/cmprocessreporttype",
  component: CmProcessReportType,
  abstract: true
};