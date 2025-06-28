import { Ng2StateDeclaration } from "@uirouter/angular";
import { RecordLock } from './recordLock.component';

export const recordLockState: Ng2StateDeclaration = {
    name: 'app.codemaintenance.recordlock',
    url: '/recordlock',
    component: RecordLock,
    abstract: true,
};