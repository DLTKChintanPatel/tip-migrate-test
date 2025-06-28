import { Ng2StateDeclaration } from '@uirouter/angular';
import { FactoryCodeFormView } from './factoryCodeFormView.component';

export const factoryCodeFormViewState: Ng2StateDeclaration = {
    name: 'app.codemaintenance.factorycode.factorycodeformview',
    url: '/factorycodeformview',
    component: FactoryCodeFormView
};