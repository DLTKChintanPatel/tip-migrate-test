import { Ng2StateDeclaration } from "@uirouter/angular";
import { PartCriticalityCodeList } from './partCriticalityCodeList.component';

export const partCriticalityCodeListState: Ng2StateDeclaration = {
    name: 'app.codemaintenance.partcriticalitycode.partcriticalitycodelist',
    url: '/partcriticalitycodelist',
    component: PartCriticalityCodeList
};