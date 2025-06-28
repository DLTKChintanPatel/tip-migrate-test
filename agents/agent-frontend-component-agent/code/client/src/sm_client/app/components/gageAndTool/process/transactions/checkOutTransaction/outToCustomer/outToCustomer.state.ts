import { Ng2StateDeclaration } from "@uirouter/angular";
import { OutToCustomerComponent } from "./outToCustomer.component";

export const outToCustomerState: Ng2StateDeclaration = {
    name: 'app.gtcheckouttransaction.outtocustomer',
    url: '/outtocustomer',
    component: OutToCustomerComponent
}