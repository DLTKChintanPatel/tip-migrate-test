import { Ng2StateDeclaration } from "@uirouter/angular";
import { OutByEmployeeComponent } from "./outByEmployee.component";

export const outByEmployeeState: Ng2StateDeclaration = {
    name: 'app.gtcheckouttransaction.outbyemployee',
    url: '/outbyemployee',
    component: OutByEmployeeComponent
}