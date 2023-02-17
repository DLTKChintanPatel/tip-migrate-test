import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { poLineState } from "./poLine.state";
import { PoLine } from "./poLine.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                poLineState
            ]
        })
    ],
    declarations: [ PoLine ]
})

export class PoLineModule {};