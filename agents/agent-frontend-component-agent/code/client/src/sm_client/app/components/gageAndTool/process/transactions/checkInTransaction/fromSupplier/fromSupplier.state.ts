import { Ng2StateDeclaration } from "@uirouter/angular";
import { CheckInTransactionFromSupplierComponent } from "./fromSupplier.component";

export const checkInTransactionFromSupplierState: Ng2StateDeclaration = {
    name: 'app.gtcheckintransaction.transferinfromsupplier',
    url: '/transactioninfromsupplier',
    component: CheckInTransactionFromSupplierComponent
}