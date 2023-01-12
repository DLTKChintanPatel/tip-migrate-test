import {Ng2StateDeclaration} from "@uirouter/angular";
import {Introduction} from './introduction.component';

export const introductionState: Ng2StateDeclaration = {
    name: "app.suppliermanagement.suppliercommadmin.introduction",
    url: "/introduction",
    component: Introduction
};