'use strict';

import {Ng2StateDeclaration} from "@uirouter/angular";
import { OperationCodeListComponent } from "./operationCodeList.component";

export const operationCodeListState: Ng2StateDeclaration = { 
  name: "app.operationcode.operationcodelist",
  url: "/operationcodelist",
  component: OperationCodeListComponent,
};

