import {Ng2StateDeclaration} from "@uirouter/angular";
import {IpFai} from './ipFai.component';

export const ipFaiState: Ng2StateDeclaration = {
  name: "app.ipfai",
  url: "/ipfai",
  component: IpFai,
  abstract: false
};