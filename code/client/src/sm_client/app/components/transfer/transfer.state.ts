// MIGRATION: UI-Router state temporarily disabled during Angular Router migration
// This state will be converted to Angular Router route configuration

// Original UI-Router state:
/*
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
    "businessUnit": null,
    "workFlowChangedFromFavorite": null
  }
};*/

// TODO: Convert to Angular Router route in centralized routing configuration
