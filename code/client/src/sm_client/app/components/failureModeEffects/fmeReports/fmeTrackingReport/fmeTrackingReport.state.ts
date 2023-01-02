import {Ng2StateDeclaration} from "@uirouter/angular";
import {FmeTrackingReport} from './fmeTrackingReport.component';

export const fmeTrackingReportState: Ng2StateDeclaration = { 
  name: "app.fmereports.fmetrackingreport",
  url: "/fmetrackingreport",
  component: FmeTrackingReport
};