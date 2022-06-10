import { Ng2StateDeclaration } from "@uirouter/angular";
import { ManufacturerList } from './manufacturerList.component';

export const manufacturerListState: Ng2StateDeclaration = {
    name: 'app.codemaintenance.manufacturer.manufacturerlist',
    url: '/manufacturerList',
    component: ManufacturerList
};