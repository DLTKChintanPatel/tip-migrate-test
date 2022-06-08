import { Ng2StateDeclaration } from "@uirouter/angular";
import { PartGroupFormView } from './partGroupFormView.component';

export const partGroupFormViewState: Ng2StateDeclaration = {
    name: 'app.codemaintenance.partgroup.partgroupformview',
    url: '/partgroupformview',
    component: PartGroupFormView
}