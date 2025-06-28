import {Ng2StateDeclaration} from "@uirouter/angular";
import {SpcParametersControl} from './spcParametersControl.component';

export const spcParametersControlState: Ng2StateDeclaration = {
    name: "app.statisticalprocesscontrol.spcparameters.spcparameterscontrol",
    url: "/spcparameterscontrol",
    component: SpcParametersControl
};
