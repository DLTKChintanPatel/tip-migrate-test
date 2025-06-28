import { Ng2StateDeclaration } from "@uirouter/angular";
import { NcDiscrepancyComponent } from 'src/sm_client/app/components/nonconformance/ncDiscrepancy/ncDiscrepancy.component';

export const ncTypeSetupUiConfigDiscrepancyState: Ng2StateDeclaration = { 
  name: "app.nctypesetup.nctypesetupuiconfig.discrepancy",
  url: "/discrepancy",
  component: NcDiscrepancyComponent,
};