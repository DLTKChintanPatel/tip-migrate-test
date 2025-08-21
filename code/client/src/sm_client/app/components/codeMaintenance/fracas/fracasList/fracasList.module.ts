import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
// MIGRATION: State import disabled
// import {fracasListState} from [state file];
import {FracasList} from './fracasList.component';

@NgModule({
    imports: [
        GridModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule.forChild([])
    ],
    declarations: [FracasList],})
class FracasListModule { }

export { FracasListModule };
