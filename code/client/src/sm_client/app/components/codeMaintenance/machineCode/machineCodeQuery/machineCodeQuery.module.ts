import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { machineCodeQueryState } from "./machineCodeQuery.state";
import { MachineCodeQuery } from './machineCodeQuery.component';
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { DxCheckBoxModule } from 'devextreme-angular';
import { CommonModule } from "@angular/common";

@NgModule({
    imports: [
        FormsModule,
        DxCheckBoxModule,
        TipAttributeDirectivesModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                machineCodeQueryState
            ]
        }),
    ],
    declarations: [ MachineCodeQuery ]
})

class MachineCodeQueryModule { }

export { MachineCodeQueryModule };