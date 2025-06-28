import { Ng2StateDeclaration } from "@uirouter/angular";
import { OutToSupplierComponent } from "./outToSupplier.component";

export const outToSupplierState: Ng2StateDeclaration = {
    name: 'app.gtcheckouttransaction.outtosupplier',
    url: '/outtosupplier',
    component: OutToSupplierComponent
}