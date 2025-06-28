import {Ng2StateDeclaration} from "@uirouter/angular";
import {SpcParameters} from './spcParameters.component';

export const spcParametersState: Ng2StateDeclaration = {
    name: "app.statisticalprocesscontrol.spcparameters",
    url: "/spcparameters",
    component: SpcParameters,
    abstract: true
};
