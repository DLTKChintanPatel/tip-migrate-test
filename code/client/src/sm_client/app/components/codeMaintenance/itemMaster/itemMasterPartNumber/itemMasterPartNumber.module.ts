import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import {FormsModule} from "@angular/forms";
import { ProductGroupFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.module';
import { ProductSubGroupFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.module';
import { RouteCodeFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module';
import { PartGroupFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/partGroupFindForm/partGroupFindForm.module';
import { FactoryFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.module';
import { CommodityFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.module';
import { PartCriticalityFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.module';
import { DataSegmentFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module';
// MIGRATION: Missing modules commented out - tipInfoDrilldown and tipZoomMemoForm not found
// import { TipInfoDrilldownModule } from 'src/sm_client/app/components/tipBasicComponents/tipInfoDrilldown/tipInfoDrilldown.module';
// import { TipZoomMemoFormModule } from 'src/sm_client/app/components/tipBasicComponents/tipZoomMemoForm/tipZoomMemoForm.module';
import {ItemMasterPartNumber} from "./itemMasterPartNumber.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {ItemMasterPartNumberState} from [state file];
import {TipAdminUiDrawerModule} from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import {TipUiSortableModule} from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import {TipQaUiModule} from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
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
        ItemMasterPartNumber,
    ],
})
class ItemMasterPartNumberModule {
}

export {ItemMasterPartNumberModule};
