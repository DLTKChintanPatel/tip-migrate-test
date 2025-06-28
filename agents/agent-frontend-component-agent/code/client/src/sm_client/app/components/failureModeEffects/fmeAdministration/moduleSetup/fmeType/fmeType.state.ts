import { Ng2StateDeclaration } from "@uirouter/angular";
import { FmeTypeComponent } from './fmeType.component';

export const fmeTypeState: Ng2StateDeclaration = {
    name: 'app.fmetype',
    url: '/fmetype',
    component: FmeTypeComponent,
    abstract: true
};