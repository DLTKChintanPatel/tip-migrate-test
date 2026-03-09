// MIGRATION: UI-Router import disabled
// import {Ng2StateDeclaration} from '@uirouter/angular';
import {GlobalProductParametersDelaComponent} from './globalProductParametersDela.component';

// MIGRATION: State declaration disabled during Angular Router migration
export const globalProductParametersDelaState: any = {
    name: 'app.accesscontrol.globalproductparameters.globalproductparametersdela',
    url: '/globalproductparametersdela',
    component: GlobalProductParametersDelaComponent,
    redirectTo: 'app.accesscontrol.globalproductparameters.globalproductparametersdela.setup'
};
