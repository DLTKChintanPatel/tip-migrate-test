'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { TransferComponent } from "./transfer.component";

export const transferState: Ng2StateDeclaration = { 
  name: "app.transfer",
  url: "/transfer",
  component: TransferComponent,
  params: {
    "state":  null,
    "module":   null,
    "query":   null,
    "casn":   null,
    "chsn":   null,
    "amsn":   null,
    "apqsn":   null,
    "ncsn":   null,
    "dmsn":   null,
    "rsksn":  null,
    "cmsn":   null,
    "businessUnit": null,
    "workFlowChangedFromFavorite": null
  }
};