import { Ng2StateDeclaration } from '@uirouter/angular';
import { CustomerTypeFormView } from './customerTypeFormView.component';

export const customerTypeFormViewState: Ng2StateDeclaration = {
    name: 'app.codemaintenance.customertype.customertypeformview',
    url: '/customertypeformview',
    component: CustomerTypeFormView
};