import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import {fracasListState} from "./fracasList.state";
import {FracasList} from "./fracasList.component";

@NgModule({
    imports: [
        GridModule,
        UIRouterModule.forChild({
            states: [
                fracasListState
            ]
        }),
    ],
    declarations: [FracasList]
})
class FracasListModule { }

export { FracasListModule };
