import {NgModule} from "@angular/core";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
import {UIRouterModule} from "@uirouter/angular";
import {ProgramCodeList} from "./programCodeList.component";
import {programCodeListState} from "./programCodeList.state";

@NgModule({
    imports: [
        GridModule,
        UIRouterModule.forChild({
            states: [
                programCodeListState
            ]
        }),
    ],
    declarations: [ProgramCodeList]
})
class ProgramCodeListModule { }

export { ProgramCodeListModule };