import {NgModule} from "@angular/core";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
import {UIRouterModule} from "@uirouter/angular";
import {exportClassificationListState} from "./exportClassificationList.state";
import {ExportClassificationList} from "./exportClassificationList.component";

@NgModule({
    imports: [
        GridModule,
        UIRouterModule.forChild({
            states: [
                exportClassificationListState
            ]
        }),
    ],
    declarations: [ExportClassificationList]
})
class ExportClassificationListModule { }

export { ExportClassificationListModule };