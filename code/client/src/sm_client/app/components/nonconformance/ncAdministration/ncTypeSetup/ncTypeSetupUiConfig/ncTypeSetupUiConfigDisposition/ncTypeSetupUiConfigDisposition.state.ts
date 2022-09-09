import { Ng2StateDeclaration } from "@uirouter/angular";
import { NcDispositionComponent } from 'src/sm_client/app/components/nonconformance/ncDisposition/ncDisposition.component';

export const ncTypeSetupUiConfigDispositionState: Ng2StateDeclaration = { 
  name: "app.nctypesetup.nctypesetupuiconfig.disposition",
  url: "/disposition",
  component: NcDispositionComponent,
};