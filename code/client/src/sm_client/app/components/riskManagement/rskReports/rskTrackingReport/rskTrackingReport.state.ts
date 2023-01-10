import { Ng2StateDeclaration } from "@uirouter/angular";
import { RskTrackingReport } from "./rskTrackingReport.component";

export const rskTrackingReportState : Ng2StateDeclaration = {
    name: 'app.rskreports.rsktrackingreport',
    url: '/rsktrackingreport',
    component: RskTrackingReport,
}