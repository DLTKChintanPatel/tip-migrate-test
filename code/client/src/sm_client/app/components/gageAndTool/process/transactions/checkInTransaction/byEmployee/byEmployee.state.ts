import { Ng2StateDeclaration } from "@uirouter/angular";
import { CheckInTransactionByEmployeeComponent } from "./byEmployee.component";

export const checkInTransactionByEmployeeState: Ng2StateDeclaration = {
    name: 'app.gtcheckintransaction.transferinbyemployee',
    url: '/transferinbyemployee',
    component: CheckInTransactionByEmployeeComponent
}