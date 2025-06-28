import { Ng2StateDeclaration } from '@uirouter/angular';
import { ProcessCodeFormView } from './processCodeFormView.component';

export const processCodeFormViewState: Ng2StateDeclaration = {
    name: 'app.codemaintenance.processcode.processcodeformview',
    url: '/processcodeformview',
    component: ProcessCodeFormView
};