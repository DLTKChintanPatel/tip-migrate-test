import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { AlternatePartFindFormModule } from "src/sm_client/app/components/common/findFormAngular/alternatePartFindForm/alternatePartFindForm.module";
import { BinLocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/binLocationFindForm/binLocationFindForm.module";
import { CommodityFindFormModule } from "src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.module";
import { ContractFindFormModule } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.module";
import { CustomerFindFormModule } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.module";
import { DataSegmentFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { FactoryFindFormModule } from "src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { ManufacturerFindFormModule } from "src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.module";
import { ModelNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/modelNumberFindForm/modelNumberFindForm.module";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { PoNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.module";
import { ProcessFindFormModule } from "src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.module";
import { ProductGroupFindFormModule } from "src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.module";
import { ProductSubGroupFindFormModule } from "src/sm_client/app/components/common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.module";
import { ProgramFindFormModule } from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.module";
import { ProjectFindFormModule } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.module";
import { ReceiverFindFormModule } from "src/sm_client/app/components/common/findFormAngular/receiverFindForm/receiverFindForm.module";
import { SupplierFindFormModule } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { WorkCenterFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { WorkOrderFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipTwoPaneFormModule } from "src/sm_client/app/components/common/tipTwoPaneForm/tipTwoPaneForm.module";
import { TipZoomMemoFormModule } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAdminUiDrawerModule } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipQaUiModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { NcIdentificationComponent } from "./ncIdentification.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { OperationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module";
import {AssetNumberFindFormModule} from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { ProcedureCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/procedureCodeFindForm/procedureCodeFindForm.module";
import { NcTypeListModalModule } from 'src/sm_client/app/components/common/ncTypeListModal/ncTypeListModal.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAdminUiDrawerModule,
        TipQaUiModule,
        TipUiSortableModule,
        TipInfoDrilldownModule,
        AlternatePartFindFormModule,
        ContractFindFormModule,
        CustomerFindFormModule,
        FactoryFindFormModule,
        LocationFindFormModule,
        PartNumberFindFormModule,
        ProductGroupFindFormModule,
        ProductSubGroupFindFormModule,
        ProgramFindFormModule,
        PoNumberFindFormModule,
        ProcessFindFormModule,
        ProjectFindFormModule,
        ReceiverFindFormModule,
        SupplierFindFormModule,
        WorkCenterFindFormModule,
        WorkOrderFindFormModule,
        DataSegmentFindFormModule,
        ManufacturerFindFormModule,
        LoginIdFindFormModule,
        CommodityFindFormModule,
        ModelNumberFindFormModule,
        BinLocationFindFormModule,
        OperationFindFormModule,
        TipZoomMemoFormModule,
        TipTwoPaneFormModule,
        TipAttributeDirectivesModule,
        ProcedureCodeFindFormModule,
        NcTypeListModalModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        AssetNumberFindFormModule,
        NcIdentificationComponent
    ],
    exports: [
        NcIdentificationComponent
    ],
})
export class NcIdentificationModule {}
