import { Ng2StateDeclaration } from "@uirouter/angular";
import { FactoryCode } from './factoryCode.component';

export const factoryCodeState: Ng2StateDeclaration = {
    name: 'app.codemaintenance.factorycode',
    url: '/factorycode',
    component: FactoryCode,
    abstract: true,
    params: {
        "accessType": null,
    },
};