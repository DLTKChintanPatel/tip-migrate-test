import { Ng2StateDeclaration } from "@uirouter/angular";
import { Receipts } from "./receipts.component";

export const receiptsState : Ng2StateDeclaration = {
    name: 'app.purchasingdetail.receipts',
    url: '/receipts',
    component: Receipts,
}