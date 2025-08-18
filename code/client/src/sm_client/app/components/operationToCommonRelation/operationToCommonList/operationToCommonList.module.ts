// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
import { RouterModule } from "@angular/router";import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {NgModule} from "@angular/core";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {operationToCommonListState} from "./operationToCommonList.state";
import {OperationToCommonList} from "./operationToCommonList.component";
import {GridModule} from "../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GridModule,

    ],
    declarations: [OperationToCommonList]
})
class OperationToCommonListModule { }

export { OperationToCommonListModule };
