import {Ng2StateDeclaration} from "@uirouter/angular";
import {Header} from './header.component';

export const headerState: Ng2StateDeclaration = {
    name: "app.suppliermanagement.suppliercommadmin.header",
    url: "/header",
    component: Header
};