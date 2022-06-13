import { Ng2StateDeclaration } from '@uirouter/angular';
import { ManufacturerFormView } from './manufacturerFormView.component';

export const manufacturerFormViewState: Ng2StateDeclaration = {
    name: 'app.codemaintenance.manufacturer.manufacturerformview',
    url: '/manufacturerformview',
    component: ManufacturerFormView
};