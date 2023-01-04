import { Ng2StateDeclaration } from "@uirouter/angular";
import { MachineCodeFormView } from './machineCodeFormView.component';

export const machineCodeFormViewState: Ng2StateDeclaration = {
    name: 'app.codemaintenance.machinecode.machinecodeformview',
    url: '/machinecodeformview',
    component: MachineCodeFormView,
}