import { Ng2StateDeclaration } from "@uirouter/angular";
import { NcClosureComponent } from 'src/sm_client/app/components/nonconformance/ncClosure/ncClosure.component';

export const ncTypeSetupUiConfigClosureState: Ng2StateDeclaration = { 
  name: "app.nctypesetup.nctypesetupuiconfig.closure",
  url: "/closure",
  component: NcClosureComponent,
};