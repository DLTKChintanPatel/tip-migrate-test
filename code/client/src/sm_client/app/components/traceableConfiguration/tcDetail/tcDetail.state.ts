'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { TcDetail } from "./tcDetail.component";
export const TcDetailState: Ng2StateDeclaration = { 
  name: "app.traceableconfiguration.tcdetail",
  url: "/tcdetail",
  component: TcDetail,
  params: {
    "serialNum":      null,
    "lotCode":        null,
    "dateCode":       null,
    "traceCode":      null,
    "heatCode":       null,
    "partNumber":     null,
    "workOrder":      null,
    "receiverNumber": null,
    "ipsn":           null,
    "snSetup":        null,
    "snPwadmin":      null,
    "ulsn":           null,
    "accessType":     null,
    "stateToReturn":  null
},
  
};