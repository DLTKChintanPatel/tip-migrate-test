import { Ng2StateDeclaration } from "@uirouter/angular";
import { IpMainSerialComponent } from "./ipMainSerial.component";

export const ipMainSerialState : Ng2StateDeclaration = {
    name: 'app.ipmain.ipmainserial',
    url: '/ipmainserial',
    component: IpMainSerialComponent,
}

