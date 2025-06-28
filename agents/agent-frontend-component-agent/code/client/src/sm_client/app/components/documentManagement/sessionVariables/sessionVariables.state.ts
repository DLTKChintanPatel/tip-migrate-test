'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { SessionVariables } from "./sessionVariables.component";

export const sessionVariablesState: Ng2StateDeclaration = { 
  name: "app.documentmanagement.sessionvariables",
  url: "/sessionvariables",
  component: SessionVariables,
};