import { Ng2StateDeclaration } from "@uirouter/angular";
import { Manufacturer } from './manufacturer.component';

export const manufacturerState: Ng2StateDeclaration = {
    name: 'app.codemaintenance.manufacturer',
    url: '/manufacturer',
    component: Manufacturer,
    abstract: true,
};