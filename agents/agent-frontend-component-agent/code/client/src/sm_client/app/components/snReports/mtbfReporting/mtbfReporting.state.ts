import {Ng2StateDeclaration} from "@uirouter/angular";
import {MtbfReporting} from './mtbfReporting.component';

export const mtbfReportingState: Ng2StateDeclaration = { 
  name: "app.snreports.mtbfreporting",
  url: "/mtbfreporting",
  component: MtbfReporting
};