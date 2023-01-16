import {Ng2StateDeclaration} from "@uirouter/angular";
import { IpTypeParams } from './ipTypeParams.component';

export const ipTypeParamsState: Ng2StateDeclaration = { 
  name: "app.iptypeparams",
  url: "/iptypeparams",
  component: IpTypeParams,
  abstract: true
};