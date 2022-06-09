import { Ng2StateDeclaration } from '@uirouter/angular';
import {FactoryCodeQuery } from './factoryCodeQuery.component';

export const factoryCodeQueryState: Ng2StateDeclaration = {
    name: 'app.codemaintenance.factorycode.factorycodequery',
    url: '/factorycodequery',
    component: FactoryCodeQuery
}