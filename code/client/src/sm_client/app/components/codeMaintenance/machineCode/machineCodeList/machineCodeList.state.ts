import { Ng2StateDeclaration } from '@uirouter/angular';
import { MachineCodeList } from './machineCodeList.component';

export const machineCodeListState: Ng2StateDeclaration = {
    name: 'app.codemaintenance.machinecode.machinecodelist',
    url: '/machinecodelist',
    component: MachineCodeList,
};