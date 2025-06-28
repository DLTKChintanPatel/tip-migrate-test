'use strict';

import {Ng2StateDeclaration} from "@uirouter/angular";
import { SupplierRecoveryComponent } from "./supplierRecovery.component";

export const supplierRecoveryState: Ng2StateDeclaration = { 
  name: "app.suppliermanagement.supplierrecovery",
  url: "/supplierrecovery",
  component: SupplierRecoveryComponent
};
