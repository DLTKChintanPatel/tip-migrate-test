// MIGRATION: UI-Router import disabled
// import {Ng2StateDeclaration} from "@uirouter/angular";
import {GlobalProductParametersDelaStatusComponent} from './globalProductParametersDelaStatus.component';

// MIGRATION: State declaration disabled during Angular Router migration
export const globalProductParametersDelaStatusState: any = {
    name: "app.accesscontrol.globalproductparameters.globalproductparametersdela.status",
    url: "/status",
    component: GlobalProductParametersDelaStatusComponent
};
