import { Ng2StateDeclaration } from "@uirouter/angular";
import { CheckInTransactionComponent } from "./checkInTransaction.component";

export const checkInTransactionState: Ng2StateDeclaration = {
    name: 'app.gtcheckintransaction',
    url: '/gtcheckintransaction',
    component: CheckInTransactionComponent
}