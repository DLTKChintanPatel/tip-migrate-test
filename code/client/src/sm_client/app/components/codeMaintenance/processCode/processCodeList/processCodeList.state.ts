import { Ng2StateDeclaration } from "@uirouter/angular";
import { ProcessCodeList } from './processCodeList.component';

export const processCodeListState: Ng2StateDeclaration = {
    name: 'app.codemaintenance.processcode.processcodelist',
    url: '/processCodeList',
    component: ProcessCodeList
};