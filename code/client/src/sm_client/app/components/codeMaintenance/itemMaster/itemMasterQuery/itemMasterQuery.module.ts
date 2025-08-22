import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import {FormsModule} from "@angular/forms";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {ItemMasterQueryState} from [state file];
import {ItemMasterQuery} from "./itemMasterQuery.component";
import { DxCheckBoxModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common';
import { ProductGroupFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.module';
import { ProductSubGroupFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.module';
import { PartNumberFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module';
import { RouteCodeFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module';
import { PartGroupFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/partGroupFindForm/partGroupFindForm.module';
import { FactoryFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.module';
import { CommodityFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.module';
import { PartCriticalityFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.module';
import { DataSegmentFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module';
import { TipAdminUiDrawerModule } from 'src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module';
import { TipUiSortableModule } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module';
import { TipQaUiModule } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module';
// MIGRATION: Missing modules commented out - tipInfoDrilldown and tipZoomMemoForm not found
// import { TipInfoDrilldownModule } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module';
// import { TipZoomMemoFormModule } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module';
@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ProductGroupFindFormModule, ProductSubGroupFindFormModule,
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
        TipQaUiModule,
        ItemMasterQuery,
    ],
})
class ItemMasterQueryModule {
}

export {ItemMasterQueryModule};