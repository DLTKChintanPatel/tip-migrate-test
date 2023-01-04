import { Ng2StateDeclaration } from '@uirouter/angular';
import { MachineCode } from './machineCode.component';

export const machineCodeState: Ng2StateDeclaration = {
    name: 'app.codemaintenance.machinecode',
    url: '/machinecode',
    component: MachineCode,
    abstract: true,
}