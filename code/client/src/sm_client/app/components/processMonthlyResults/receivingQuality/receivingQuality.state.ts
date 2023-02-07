import {Ng2StateDeclaration} from "@uirouter/angular";
import {ReceivingQuality} from "./receivingQuality.component";

export const ReceivingQualityState: Ng2StateDeclaration = {
    name: "app.processmonthlyresults.receivingquality",
    url: "/receivingquality",
    component: ReceivingQuality,
};
