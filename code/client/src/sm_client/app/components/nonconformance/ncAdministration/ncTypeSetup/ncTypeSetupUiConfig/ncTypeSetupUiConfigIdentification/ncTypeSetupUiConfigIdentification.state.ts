import { Ng2StateDeclaration } from "@uirouter/angular";
import { NcIdentificationComponent } from '../../../../ncIdentification/ncIdentification.component';

export const ncTypeSetupUiConfigIdentificationState: Ng2StateDeclaration = { 
  name: "app.nctypesetup.nctypesetupuiconfig.identification",
  url: "/identification",
  component: NcIdentificationComponent,
};