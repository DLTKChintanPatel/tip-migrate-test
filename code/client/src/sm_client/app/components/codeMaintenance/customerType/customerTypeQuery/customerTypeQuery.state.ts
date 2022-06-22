import { Ng2StateDeclaration } from '@uirouter/angular';
import { CustomerTypeQuery } from './customerTypeQuery.component';

export const customerTypeQueryState: Ng2StateDeclaration = {
    name: 'app.codemaintenance.customertype.customertypequery',
    url: '/customertypequery',
    component: CustomerTypeQuery
}