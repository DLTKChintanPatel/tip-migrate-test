import {Ng2StateDeclaration} from "@uirouter/angular";
import {ApqProcessReportType} from './apqProcessReportType.component';

export const apqProcessReportTypeState: Ng2StateDeclaration = { 
  name: "app.apqprocessreporttype",
  url: "/apqprocessreporttype",
  component: ApqProcessReportType,
  abstract: true
};