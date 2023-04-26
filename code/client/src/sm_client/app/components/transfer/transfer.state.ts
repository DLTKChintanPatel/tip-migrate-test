'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { TransferComponent } from "./transfer.component";

export const transferState: Ng2StateDeclaration = { 
  name: "app.transfer",
  url: "/transfer",
  component: TransferComponent,
  params: {
    "ncsn":                 null,
  }
};