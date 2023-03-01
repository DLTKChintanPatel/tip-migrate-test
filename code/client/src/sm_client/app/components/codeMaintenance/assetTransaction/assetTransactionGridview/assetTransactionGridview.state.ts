// LINT_TAG 40BEA536D3916814496E836CFE115980BF711E5E5EB30231608E7D3C51800F42
'use strict';

import {Ng2StateDeclaration} from "@uirouter/angular";
import { AssetTransactionGridviewComponent } from "./assetTransactionGridview.component";

export const assetTransactionGridviewState: Ng2StateDeclaration = { 
  name: "app.assettransaction.assettransactiongridview",
  url: "/assettransaction/assettransactiongridview",
  component: AssetTransactionGridviewComponent
};
