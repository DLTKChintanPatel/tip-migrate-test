import { Ng2StateDeclaration } from '@uirouter/angular';
import { ManufacturerQuery } from './manufacturerQuery.component';

export const manufacturerQueryState: Ng2StateDeclaration = {
    name: 'app.codemaintenance.manufacturer.manufacturerquery',
    url: '/manufacturerquery',
    component: ManufacturerQuery
}