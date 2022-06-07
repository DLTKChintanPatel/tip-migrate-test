import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { MachineCodeQueryModule } from './machineCodeQuery/machineCodeQuery.module';
import { MachineCodeFormViewModule } from './machineCodeFormView/machineCodeFormView.module';
import { MachineCodeListModule } from './machineCodeList/machineCodeList.module';
import { MachineCode } from './machineCode.component';
import { machineCodeState } from './machineCode.state';

@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                machineCodeState
            ]
        }),
        MachineCodeQueryModule,
        MachineCodeFormViewModule,
        MachineCodeListModule,
    ],
    declarations: [ MachineCode ],
    entryComponents: [],
})

class MachineCodeModule { }

export { MachineCodeModule };