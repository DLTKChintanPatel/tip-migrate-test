import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { MachineCodeQueryModule } from './machineCodeQuery/machineCodeQuery.module';
import { MachineCodeFormViewModule } from './machineCodeFormView/machineCodeFormView.module';
import { MachineCodeListModule } from './machineCodeList/machineCodeList.module';
import { MachineCode } from './machineCode.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { machineCodeState } from ...;

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        MachineCodeQueryModule,
        MachineCodeFormViewModule,
        MachineCodeListModule
    ],
    declarations: [ MachineCode ],
    
})

class MachineCodeModule { }

export { MachineCodeModule };