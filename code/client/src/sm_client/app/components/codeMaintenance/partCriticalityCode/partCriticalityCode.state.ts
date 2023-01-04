import { Ng2StateDeclaration } from '@uirouter/angular';
import { PartCriticalityCode } from './partCriticalityCode.component';

export const partCriticalityCodeState: Ng2StateDeclaration = {
    name: 'app.codemaintenance.partcriticalitycode',
    url: '/partcriticalitycode',
    component: PartCriticalityCode,
    abstract: true
};