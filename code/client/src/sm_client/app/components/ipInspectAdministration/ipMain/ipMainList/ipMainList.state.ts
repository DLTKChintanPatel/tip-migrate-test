import { Ng2StateDeclaration } from "@uirouter/angular";
import { IpMainListComponent } from "./ipMainList.component";

export const ipMainListState : Ng2StateDeclaration = {
    name: 'app.ipmain.ipmainlist',
    url: '/ipmainlist',
    component: IpMainListComponent,
}

