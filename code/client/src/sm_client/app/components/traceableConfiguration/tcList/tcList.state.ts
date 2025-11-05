'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { TcList } from "./tcList.component";


export const TcListState: Ng2StateDeclaration = {
  name: "app.traceableconfiguration.tclist",
  url: "/tclist",
  component: TcList,
  params:   {
    "accessType": null,
    "stateToReturn": null,
  },

};