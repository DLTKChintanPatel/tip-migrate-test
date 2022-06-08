import { Ng2StateDeclaration } from '@uirouter/angular';
import { PartGroupList } from './partGroupList.component';

export const partGroupListState: Ng2StateDeclaration = {
    name: 'app.codemaintenance.partgroup.partgrouplist',
    url: '/partgrouplist',
    component: PartGroupList,
};