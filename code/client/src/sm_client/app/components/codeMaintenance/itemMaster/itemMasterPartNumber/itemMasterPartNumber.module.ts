import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import {FormsModule} from "@angular/forms";
import { ProductGroupFindFormModule } from '../../../common/findFormAngular/productGroupFindForm/productGroupFindForm.module';
import { ProductSubGroupFindFormModule } from '../../../common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.module';
import { RouteCodeFindFormModule } from '../../../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module';
import { PartGroupFindFormModule } from '../../../common/findFormAngular/partGroupFindForm/partGroupFindForm.module';
import { FactoryFindFormModule } from '../../../common/findFormAngular/factoryFindForm/factoryFindForm.module';
import { CommodityFindFormModule } from '../../../common/findFormAngular/commodityFindForm/commodityFindForm.module';
import { PartCriticalityFindFormModule } from '../../../common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.module';
import { DataSegmentFindFormModule } from '../../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module';
// MIGRATION: Missing modules commented out - tipInfoDrilldown and tipZoomMemoForm not found
// import { TipInfoDrilldownModule } from '../../../tipBasicComponents/tipInfoDrilldown/tipInfoDrilldown.module';
// import { TipZoomMemoFormModule } from '../../../tipBasicComponents/tipZoomMemoForm/tipZoomMemoForm.module';
import {ItemMasterPartNumber} from "./itemMasterPartNumber.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {ItemMasterPartNumberState} from [state file];
import {TipAdminUiDrawerModule} from "../../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import {TipUiSortableModule} from "../../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import {TipQaUiModule} from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        TipAdminUiDrawerModule,
        TipUiSortableModule,
        TipQaUiModule,
        ProductGroupFindFormModule,
        ProductSubGroupFindFormModule,
        RouteCodeFindFormModule,
        PartGroupFindFormModule,
        FactoryFindFormModule,
        CommodityFindFormModule,
        PartCriticalityFindFormModule,
        DataSegmentFindFormModule,
        // MIGRATION: Missing modules commented out
        // TipInfoDrilldownModule,
        // TipZoomMemoFormModule
        ],
    declarations: [ItemMasterPartNumber],})
class ItemMasterPartNumberModule {
}

export {ItemMasterPartNumberModule};
