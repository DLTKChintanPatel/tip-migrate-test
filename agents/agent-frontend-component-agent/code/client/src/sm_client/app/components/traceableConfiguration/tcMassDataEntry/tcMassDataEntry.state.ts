'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";

import { TcMassDataEntry } from "./tcMassDataEntry.component";


export const TcMassDataEntryState: Ng2StateDeclaration = { 
  name: "app.traceableconfiguration.tcmassdataentry",
  url: "/tcmassdataentry",
  component: TcMassDataEntry 
  
  
};