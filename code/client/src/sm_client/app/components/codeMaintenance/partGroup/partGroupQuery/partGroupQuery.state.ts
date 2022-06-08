import { Ng2StateDeclaration } from '@uirouter/angular';
import { PartGroupQuery } from './partGroupQuery.component';

export const partGroupQueryState: Ng2StateDeclaration = {
    name: 'app.codemaintenance.partgroup.partgroupquery',
    url: '/partgroupquery',
    component: PartGroupQuery,
}