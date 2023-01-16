import { Ng2StateDeclaration } from "@uirouter/angular";
import { TcmTransactionOutComponent } from "./tcmTransactionOut.component";

export const tcmTransactionOutState: Ng2StateDeclaration = {
    name: 'app.tcmtransactionout',
    url: '/tcmtransactionout',
    component: TcmTransactionOutComponent
}