import {Ng2StateDeclaration} from "@uirouter/angular";
import { SnParams } from './snParams.component';

export const snParamsState: Ng2StateDeclaration = { 
  name: "app.snparams",
  url: "/snparams",
  component: SnParams,
  abstract: true
};