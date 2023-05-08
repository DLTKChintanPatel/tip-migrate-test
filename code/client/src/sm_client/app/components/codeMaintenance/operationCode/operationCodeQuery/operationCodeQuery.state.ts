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
};