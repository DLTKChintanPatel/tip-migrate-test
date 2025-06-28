import {Ng2StateDeclaration} from "@uirouter/angular";
import {ReportSetup} from './reportSetup.component';

export const reportSetupState: Ng2StateDeclaration = { 
  name: "app.riparameters.reportsetup",
  url: "/reportsetup",
  component: ReportSetup
};