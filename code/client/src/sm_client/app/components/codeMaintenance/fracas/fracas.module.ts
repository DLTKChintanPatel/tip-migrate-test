import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import {} from "@uirouter/angular";

import {fracasState} from "./fracas.state";
import {FracasQueryModule} from "./fracasQuery/fracasQuery.module";
import {FracasListModule} from "./fracasList/fracasList.module";
import {FracasFormViewModule} from "./fracasFormView/fracasFormView.module";
import {Fracas} from "./fracas.component";
@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule        FracasQueryModule,
        FracasListModule,
        FracasFormViewModule
    ],
    declarations: [Fracas],
    
})
class FracasModule { }

export { FracasModule };