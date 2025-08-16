import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";
import {FormsModule} from "@angular/forms";
import {ItemMasterQueryState} from "./itemMasterQuery.state";
import {ItemMasterQuery} from "./itemMasterQuery.component";
import {
    ProductGroupFindFormModule
} from "../../../common/findFormAngular/productGroupFindForm/productGroupFindForm.module";
import {
    ProductSubGroupFindFormModule
} from "../../../common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.module";
import {PartNumberFindFormModule} from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import {RouteCodeFindFormModule} from "../../../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";
import {PartGroupFindFormModule} from "../../../common/findFormAngular/partGroupFindForm/partGroupFindForm.module";
import {FactoryFindFormModule} from "../../../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import {CommodityFindFormModule} from "../../../common/findFormAngular/commodityFindForm/commodityFindForm.module";
import {
    PartCriticalityFindFormModule
} from "../../../common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.module";
import {
    DataSegmentFindFormModule
} from "../../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import {CommonModule} from "@angular/common";
import {TipAdminUiDrawerModule} from "../../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import {DxCheckBoxModule} from "devextreme-angular";
import {TipUiSortableModule} from "../../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { DragDropModule } from '@angular/cdk/drag-drop';
import {TipQaUiModule} from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipInfoDrilldownModule } from "../../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipZoomMemoFormModule } from "../../../common/tipZoomMemoForm/tipZoomMemoForm.module";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                ItemMasterQueryState
            ]
        }),
        ProductGroupFindFormModule,
        ProductSubGroupFindFormModule,
        PartNumberFindFormModule,
        RouteCodeFindFormModule,
        PartGroupFindFormModule,
        FactoryFindFormModule,
        CommodityFindFormModule,
        PartCriticalityFindFormModule,
        DataSegmentFindFormModule,
        TipAdminUiDrawerModule,
        DxCheckBoxModule,
        TipUiSortableModule,
    DragDropModule,
        TipQaUiModule,
        TipInfoDrilldownModule,
        TipZoomMemoFormModule
    ],
    declarations: [ItemMasterQuery]
})
class ItemMasterQueryModule {
}

export {ItemMasterQueryModule};