import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";

import {fracasState} from "./fracas.state";
import {FracasQueryModule} from "./fracasQuery/fracasQuery.module";
import {FracasListModule} from "./fracasList/fracasList.module";
import {FracasFormViewModule} from "./fracasFormView/fracasFormView.module";
import {Fracas} from "./fracas.component";
@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                fracasState
            ]
        }),
        FracasQueryModule,
        FracasListModule,
        FracasFormViewModule
    ],
    declarations: [Fracas],
    entryComponents: [],
})
class FracasModule { }

export { FracasModule };