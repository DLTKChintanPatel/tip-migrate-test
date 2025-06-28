import { Ng2StateDeclaration } from "@uirouter/angular";
import { GtMasterViewTransactionComponent } from "./gtMasterViewTransaction.component";

export const gtMasterViewTransactionState: Ng2StateDeclaration = {
    name: 'app.gtmaster.gtmasterviewtransaction',
    url: '/gtmasterviewtransaction',
    component: GtMasterViewTransactionComponent
}