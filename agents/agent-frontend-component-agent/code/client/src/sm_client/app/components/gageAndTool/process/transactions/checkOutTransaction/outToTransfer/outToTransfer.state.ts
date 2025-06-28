import { Ng2StateDeclaration } from "@uirouter/angular";
import { OutToTransferComponent } from "./outToTransfer.component";

export const outToTransferState: Ng2StateDeclaration = {
    name: 'app.gtcheckouttransaction.outtotransfer',
    url: '/outtotransfer',
    component: OutToTransferComponent
}