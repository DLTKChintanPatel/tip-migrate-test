import { Ng2StateDeclaration } from "@uirouter/angular";
import { CustomerType } from './customerType.component';

export const customerTypeState: Ng2StateDeclaration = {
    name: 'app.codemaintenance.customertype',
    url: '/customertype',
    component: CustomerType,
    abstract: true,
};