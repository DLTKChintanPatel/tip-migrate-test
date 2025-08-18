import {NgModule} from "@angular/core";
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {ItemMasterRelatedSegments} from "./itemMasterRelatedSegments.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {ItemMasterRelatedSegmentsState} from "./itemMasterRelatedSegments.state";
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        DataSegmentFindFormModule,GridModule,
        DxTextBoxModule,
    ],
    declarations: [ItemMasterRelatedSegments]
})
class ItemMasterRelatedSegmentsModule {
}

export {ItemMasterRelatedSegmentsModule};