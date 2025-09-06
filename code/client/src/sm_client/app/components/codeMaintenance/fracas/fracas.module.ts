import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
// MIGRATION: State import disabled
// import {fracasState} from [state file];
import {FracasqueryModule} from "./fracasQuery/fracasQuery.module";
import {FracaslistModule} from "./fracasList/fracasList.module";
import {FracasFormViewModule} from "./fracasFormView/fracasFormView.module";
import {Fracas} from './fracas.component';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        FracasqueryModule,
        FracaslistModule,
        FracasFormViewModule,
        Fracas
    ],
})
class FracasModule { }

export { FracasModule };