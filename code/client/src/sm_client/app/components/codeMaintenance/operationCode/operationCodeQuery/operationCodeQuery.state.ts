// MIGRATION: UI-Router state temporarily disabled during Angular Router migration
// This state will be converted to Angular Router route configuration

// Original UI-Router state:
/*
'use strict';

import {Ng2StateDeclaration} from "@uirouter/angular";
import { OperationCodeQueryComponent } from "./operationCodeQuery.component";

export const operationCodeQueryState: Ng2StateDeclaration = { 
  name: "app.operationcode.operationcodequery",
  url: "/operationcodequery",
  component: OperationCodeQueryComponent,
  params:   {
      accessType:    null,
      operationCode: null,
      planNumber:    null,
      planRevision:  null
  },
};*/

// TODO: Convert to Angular Router route in centralized routing configuration
