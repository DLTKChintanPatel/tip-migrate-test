// MIGRATION: UI-Router state temporarily disabled during Angular Router migration
// This state will be converted to Angular Router route configuration

// Original UI-Router state:
/*
'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { WorkInstructionController } from "./workInstruction.component";

export const workInstructionState: Ng2StateDeclaration = { 
  name: "app.workinstruction",
  url: "/workinstruction",
  component: WorkInstructionController,
  abstract: true,
  params: {
    accessType: null
  }
};*/

// TODO: Convert to Angular Router route in centralized routing configuration
