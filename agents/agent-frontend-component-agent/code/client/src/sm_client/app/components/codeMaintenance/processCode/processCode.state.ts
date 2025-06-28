import { Ng2StateDeclaration } from "@uirouter/angular";
import { ProcessCode } from './processCode.component';

export const processCodeState: Ng2StateDeclaration = {
    name: 'app.codemaintenance.processcode',
    url: '/processcode',
    component: ProcessCode,
    abstract: true,
};