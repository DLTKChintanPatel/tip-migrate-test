import { Ng2StateDeclaration } from "@uirouter/angular";
import { IpTypeParamsUiConfig } from './ipTypeParamsUiConfig.component';

export const ipTypeParamsUiConfigState: Ng2StateDeclaration = { 
  name: "app.iptypeparams.iptypeparamsuiconfig",
  url: "/iptypeparamsuiconfig",
  component: IpTypeParamsUiConfig,
  abstract: true
};