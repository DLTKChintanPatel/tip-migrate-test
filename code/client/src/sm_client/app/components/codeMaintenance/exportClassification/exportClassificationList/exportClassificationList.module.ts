import {NgModule} from "@angular/core";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
import {} from "@uirouter/angular";
import {exportClassificationListState} from "./exportClassificationList.state";
import {ExportClassificationList} from "./exportClassificationList.component";

@NgModule({
    imports: [
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ExportClassificationList]
})
class ExportClassificationListModule { }

export { ExportClassificationListModule };