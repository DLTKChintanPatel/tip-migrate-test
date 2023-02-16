import { Ng2StateDeclaration } from "@uirouter/angular";
import {IpInspectCreateUi} from 'src/sm_client/app/components/ipInspect/ipInspectCreateUi/ipInspectCreateUi.component';

export const ipTypeParamsUiConfigCreateState: Ng2StateDeclaration = { 
  name: "app.iptypeparams.iptypeparamsuiconfig.ipinspectcreateuiuiconfigcreate",
  url: "/ipinspectcreateuiuiconfigcreate",
  component: IpInspectCreateUi,
};