


import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from "devextreme-angular";
import { OptionsComponent } from "./options.component";
import { optionsState } from "./options.state";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        UIRouterModule.forChild({
            states: [
                optionsState
            ]
        }),
    ],
    declarations: [ OptionsComponent ]
})

export class OptionsModule {};