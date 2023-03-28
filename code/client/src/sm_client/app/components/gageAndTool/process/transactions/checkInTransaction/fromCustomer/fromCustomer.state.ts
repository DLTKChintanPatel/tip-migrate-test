import { Ng2StateDeclaration } from "@uirouter/angular";
import { CheckInTransactionFromCustomerComponent } from "./fromCustomer.component";

export const checkInTransactionFromCustomerState: Ng2StateDeclaration = {
    name: 'app.gtcheckintransaction.transferinfromcustomer',
    url: '/transactioninfromcustomer',
    component: CheckInTransactionFromCustomerComponent
}