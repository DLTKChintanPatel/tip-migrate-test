import { Ng2StateDeclaration } from "@uirouter/angular";
import { NcIdentificationComponent } from 'src/sm_client/app/components/nonconformance/ncIdentification/ncIdentification.component';

export const ncTypeSetupUiConfigIdentificationState: Ng2StateDeclaration = { 
  name: "app.nctypesetup.nctypesetupuiconfig.identification",
  url: "/identification",
  component: NcIdentificationComponent,
};