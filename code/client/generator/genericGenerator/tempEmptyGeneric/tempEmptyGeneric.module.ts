import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { tempEmptyGenericState } from "./tempEmptyGeneric.state";
import { TempEmptyGeneric } from "./tempEmptyGeneric.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                tempEmptyGenericState
            ]
        })
    ],
    declarations: [ TempEmptyGeneric ]
})

export class TempEmptyGenericModule {};