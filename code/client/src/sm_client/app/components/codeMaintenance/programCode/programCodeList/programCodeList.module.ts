import {NgModule} from "@angular/core";
import { RouterModule } from "@angular/router";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
import {ProgramCodeList} from "./programCodeList.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {programCodeListState} from "./programCodeList.state";

@NgModule({
    imports: [
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ProgramCodeList]
})
class ProgramCodeListModule { }

export { ProgramCodeListModule };