import {Ng2StateDeclaration} from "@uirouter/angular";
import {Bodytext} from './bodytext.component';

export const bodytextState: Ng2StateDeclaration = {
    name: "app.suppliermanagement.suppliercommadmin.bodytext",
    url: "/bodytext",
    component: Bodytext
};