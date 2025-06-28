import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {ItemMasterRelatedSegments} from "./itemMasterRelatedSegments.component";
import {ItemMasterRelatedSegmentsState} from "./itemMasterRelatedSegments.state";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
import {
    DataSegmentFindFormModule
} from "../../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import {CommonModule} from "@angular/common";
import {DxTextBoxModule} from "devextreme-angular";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                ItemMasterRelatedSegmentsState
            ]
        }),
        DataSegmentFindFormModule,
        GridModule,
        DxTextBoxModule,
    ],
    declarations: [ItemMasterRelatedSegments]
})
class ItemMasterRelatedSegmentsModule {
}

export {ItemMasterRelatedSegmentsModule};