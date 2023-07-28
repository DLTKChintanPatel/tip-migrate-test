// LINT_TAG E1B9F364EE4AA435656AA906779B268EFE2B56C83A0ACB0B7DA0176EB0F0FEE5
'use strict';

import {Ng2StateDeclaration} from "@uirouter/angular";
import { AssetTransactionComponent } from "./assetTransaction.component";

export const assetTransactionState: Ng2StateDeclaration = { 
  name: "app.assettransaction",
  url: "/assettransaction",
  component: AssetTransactionComponent,
  params: {
    "accessType": null
  }
};

