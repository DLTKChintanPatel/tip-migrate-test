import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// import { processCodeListState } from ...;
import { ProcessCodeList } from './processCodeList.component';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';
import { CommonModule } from "@angular/common";

@NgModule({
    imports:[
        GridModule,
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ProcessCodeList],
})

export class ProcessCodeListModule { }