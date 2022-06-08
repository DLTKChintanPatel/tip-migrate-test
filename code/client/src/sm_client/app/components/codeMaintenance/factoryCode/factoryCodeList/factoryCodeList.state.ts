import { Ng2StateDeclaration } from "@uirouter/angular";
import { FactoryCodeList } from './factoryCodeList.component';

export const factoryCodeListState: Ng2StateDeclaration = {
    name: 'app.codemaintenance.factorycode.factorycodelist',
    url: '/factorycodelist',
    component: FactoryCodeList
};