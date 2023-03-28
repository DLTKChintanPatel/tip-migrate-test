import { Ng2StateDeclaration } from "@uirouter/angular";
import { CheckOutTransactionComponent } from "./checkOutTransaction.component";

export const checkOutTransactionState: Ng2StateDeclaration = {
    name: 'app.gtcheckouttransaction',
    url: '/gtcheckouttransaction',
    component: CheckOutTransactionComponent
}