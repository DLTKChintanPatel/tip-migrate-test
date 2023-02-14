'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { MdWorkOrderComponent } from "./mdWorkOrder.component";

export const mdWorkOrderState: Ng2StateDeclaration = { 
  name: "app.masterdata.mdworkorder",
  url: "/mdworkorder",
  component: MdWorkOrderComponent,
  abstract: true,
  params: {
    accessType: null
  }
};