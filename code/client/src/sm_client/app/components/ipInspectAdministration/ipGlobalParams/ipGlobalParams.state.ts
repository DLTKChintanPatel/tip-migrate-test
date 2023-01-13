import { Ng2StateDeclaration } from "@uirouter/angular";
import { IpGlobalParams } from "./ipGlobalParams.component";

export const ipGlobalParamsState: Ng2StateDeclaration = { 
    name: "app.ipglobalparams",
    url: "/ipglobalparams",
    component: IpGlobalParams,
    abstract: true
  };