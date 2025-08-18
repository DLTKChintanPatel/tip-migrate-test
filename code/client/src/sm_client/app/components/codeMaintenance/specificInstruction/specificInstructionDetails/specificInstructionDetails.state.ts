// MIGRATION: UI-Router state temporarily disabled during Angular Router migration
// This state will be converted to Angular Router route configuration

// Original UI-Router state:
/*
// // LINT_TAG 425189D1D8ADF283A3545E115C67B076D0FEA75043E15EFC24C203FCE1173C8A

'use strict';

import {Ng2StateDeclaration} from "@uirouter/angular";
import { SpecificInstructionDetailsComponent } from "./specificInstructionDetails.component";

export const specificInstructionDetailsState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.specificinstruction.specificinstructiondetails",
  url: "/specificinstructiondetails",
  component: SpecificInstructionDetailsComponent,
  "params":   {
    "invokeCreateNew": false,
    "initialValues":   null
  }
};

*/

// TODO: Convert to Angular Router route in centralized routing configuration
