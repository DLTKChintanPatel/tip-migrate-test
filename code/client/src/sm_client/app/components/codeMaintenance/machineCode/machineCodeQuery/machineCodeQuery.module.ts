import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { machineCodeQueryState } from "./machineCodeQuery.state";
import { MachineCodeQuery } from './machineCodeQuery.component';
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { DxCheckBoxModule } from "devextreme-angular";
import { CommonModule } from "@angular/common";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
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