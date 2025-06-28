'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { WOSerialNumbersComponent } from "./woSerialNumbers.component";

export const woSerialNumbersState: Ng2StateDeclaration = { 
  name: "app.masterdata.mdworkorder.woserialnumbers",
  url: "/woserialnumbers",
  component: WOSerialNumbersComponent,
};