'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { BinLocation } from './binLocation.component'

export const binLocationState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.binlocation",
  url: "/binlocation",
  component: BinLocation,
  abstract: true
};