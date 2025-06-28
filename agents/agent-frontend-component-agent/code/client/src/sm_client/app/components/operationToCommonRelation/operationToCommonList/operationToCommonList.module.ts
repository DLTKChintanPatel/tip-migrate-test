import {UIRouterModule} from "@uirouter/angular";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {NgModule} from "@angular/core";
import {operationToCommonListState} from "./operationToCommonList.state";
import {OperationToCommonList} from "./operationToCommonList.component";
import {GridModule} from "../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                operationToCommonListState
            ]
        }),
        GridModule,

    ],
    declarations: [OperationToCommonList]
})
class OperationToCommonListModule { }

export { OperationToCommonListModule };
