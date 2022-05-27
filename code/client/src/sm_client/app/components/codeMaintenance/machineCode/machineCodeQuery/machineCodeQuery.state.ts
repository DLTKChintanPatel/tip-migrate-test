import { Ng2StateDeclaration } from '@uirouter/angular';
import { MachineCodeQuery } from './machineCodeQuery.component';

export const machineCodeQueryState: Ng2StateDeclaration = {
    name: 'app.codemaintenance.machinecode.machinecodequery',
    url: '/machinecodequery',
    component: MachineCodeQuery
}