import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { machineCodeFormViewState } from "./machineCodeFormView.state";
import { MachineCodeFormView } from './machineCodeFormView.component';
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { CommonModule } from "@angular/common";

@NgModule({
    imports: [
        FormsModule,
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