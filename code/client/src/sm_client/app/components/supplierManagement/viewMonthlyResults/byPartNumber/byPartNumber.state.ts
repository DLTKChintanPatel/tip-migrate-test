import { Ng2StateDeclaration } from "@uirouter/angular";
import { ByPartNumber } from "./byPartNumber.component";

export const byPartNumberState : Ng2StateDeclaration = {
    name: 'app.suppliermanagement.viewmonthlyresults.bypartnumber',
    url: '/bypartnumber',
    component: ByPartNumber,
}