import { Ng2StateDeclaration } from '@uirouter/angular';
import { ProcessCodeQuery } from './processCodeQuery.component';

export const processCodeQueryState: Ng2StateDeclaration = {
    name: 'app.codemaintenance.processcode.processcodequery',
    url: '/processcodequery',
    component: ProcessCodeQuery
}