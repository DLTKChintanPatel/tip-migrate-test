import { Ng2StateDeclaration } from "@uirouter/angular";
import { CustomerTypeList } from './customerTypeList.component';

export const customerTypeListState: Ng2StateDeclaration = {
    name: 'app.codemaintenance.customertype.customertypelist',
    url: '/customertypelist',
    component: CustomerTypeList
};