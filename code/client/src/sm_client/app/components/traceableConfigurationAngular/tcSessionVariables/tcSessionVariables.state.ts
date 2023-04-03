'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { TcSessionVariables } from "./tcSessionVariables.component";

export const tcSessionVariablesState: Ng2StateDeclaration = { 
  name: "app.tcsessionvariables",
  url: "/tcsessionvariables",
  component: TcSessionVariables,
};