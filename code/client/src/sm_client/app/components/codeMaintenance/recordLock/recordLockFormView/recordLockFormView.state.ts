import { Ng2StateDeclaration } from '@uirouter/angular';
import { RecordLockFormView } from './recordLockFormView.component';

export const recordLockFormViewState: Ng2StateDeclaration = {
    name: 'app.codemaintenance.recordlock.recordlockformview',
    url: '/recordlockformview',
    component: RecordLockFormView
};