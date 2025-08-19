import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import {fracasListState} from "./fracasList.state";
import {FracasList} from "./fracasList.component";

@NgModule({
    imports: [
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [FracasList]
})
class FracasListModule { }

export { FracasListModule };
