import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { machineCodeFormViewState } from "./machineCodeFormView.state";
import { MachineCodeFormView } from './machineCodeFormView.component';
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { CommonModule } from "@angular/common";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                machineCodeFormViewState
            ]
        }),
    ],
    declarations: [MachineCodeFormView]
})

class MachineCodeFormViewModule { }

export { MachineCodeFormViewModule };