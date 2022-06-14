import {NgModule} from "@angular/core";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
import {UIRouterModule} from "@uirouter/angular";
import {WorkShiftList} from "./workShiftList.component";
import {workShiftListState} from "./workShiftList.state";

@NgModule({
    imports: [
        GridModule,
        UIRouterModule.forChild({
            states: [
                workShiftListState
            ]
        }),
    ],
    declarations: [WorkShiftList]
})
class WorkShiftListModule { }

export { WorkShiftListModule };
