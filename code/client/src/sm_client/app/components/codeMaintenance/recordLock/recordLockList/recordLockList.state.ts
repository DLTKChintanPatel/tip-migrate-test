import { Ng2StateDeclaration } from "@uirouter/angular";
import { RecordLockList } from './recordLockList.component';

export const recordLockListState: Ng2StateDeclaration = {
    name: 'app.codemaintenance.recordlock.recordlocklist',
    url: '/recordlocklist',
    component: RecordLockList
};