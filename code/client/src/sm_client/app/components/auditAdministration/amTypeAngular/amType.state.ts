import { Ng2StateDeclaration } from "@uirouter/angular";
import { AmTypeComponent } from './amType.component';

export const amTypeState: Ng2StateDeclaration = {
    name: 'app.amtype',
    url: '/amtype',
    component: AmTypeComponent,
    abstract: true
};