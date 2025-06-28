import { Ng2StateDeclaration } from '@uirouter/angular';
import { RecordLockQuery } from './recordLockQuery.component';

export const recordLockQueryState: Ng2StateDeclaration = {
    name: 'app.codemaintenance.recordlock.recordlockquery',
    url: '/recordlockquery',
    component: RecordLockQuery
}