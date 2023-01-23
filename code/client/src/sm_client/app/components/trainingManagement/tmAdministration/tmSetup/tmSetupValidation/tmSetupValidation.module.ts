import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { tmSetupValidationState } from "./tmSetupValidation.state";
import { TmSetupValidation } from "./tmSetupValidation.component";
import { FormsModule } from "@angular/forms";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                tmSetupValidationState
            ]
        }),
    ],
    declarations: [ TmSetupValidation ]
})

export class TmSetupValidationModule {};