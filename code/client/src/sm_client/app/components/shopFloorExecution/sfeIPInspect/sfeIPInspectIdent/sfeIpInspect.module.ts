import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";
import {TipInfoDrilldownModule} from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import {ProgramFindFormModule} from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.module";
import {LoginIdFindFormModule} from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { DataSegmentFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import {PartNumberFindFormModule} from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import {CommodityFindFormModule} from "src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.module";
import {PartGroupFindFormModule} from "src/sm_client/app/components/common/findFormAngular/partGroupFindForm/partGroupFindForm.module";
import {ProductGroupFindFormModule} from "src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.module";
import {ProductSubGroupFindFormModule} from "src/sm_client/app/components/common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.module";
import {ProjectFindFormModule} from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.module";
import {ContractFindFormModule} from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.module";
import {WorkCenterFindFormModule} from "src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import {CustomerFindFormModule} from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.module";
import {AlternatePartFindFormModule} from "src/sm_client/app/components/common/findFormAngular/alternatePartFindForm/alternatePartFindForm.module";
import {PartCriticalityFindFormModule} from "src/sm_client/app/components/common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.module";
import {FracasIdentifierFindFormModule} from "src/sm_client/app/components/common/findFormAngular/fracasIdentifierFindForm/fracasIdentifierFindForm.module";
import {WorkOrderFindFormModule} from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import {WarehouseFindFormModule} from "src/sm_client/app/components/common/findFormAngular/warehouseFindForm/warehouseFindForm.module";
import {FactoryFindFormModule} from "src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.module";
import {TipAttributeDirectivesModule} from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipAuditTrailModule } from "../../../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { TipUiSortableModule } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipAdminUiDrawerModule } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipQaUiModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipQaUiLabelModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui-label/tip-qa-ui-label.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import {LocationFindFormModule} from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { TipZoomMemoFormModule } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module";
import { TipValidationTypeInfoModule } from "src/sm_client/app/components/tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TipInfoDrilldownModule,
        ProgramFindFormModule,
        LoginIdFindFormModule,
        PartNumberFindFormModule,
        CommodityFindFormModule,
        PartGroupFindFormModule,
        ProductGroupFindFormModule,
        ProductSubGroupFindFormModule,
        ProjectFindFormModule,
        ContractFindFormModule,
        WorkCenterFindFormModule,
        CustomerFindFormModule,
        AlternatePartFindFormModule,
        PartCriticalityFindFormModule,
        FracasIdentifierFindFormModule,
        WorkOrderFindFormModule,
        WarehouseFindFormModule,
        FactoryFindFormModule,
        TipAuditTrailModule,
        TipAdminUiDrawerModule,
        TipQaUiModule,
        TipUiSortableModule,
        TipQaUiLabelModule,
        LocationFindFormModule,
        TipZoomMemoFormModule,
        TipValidationTypeInfoModule,
        DataSegmentFindFormModule
    ],
})
class SfeIpInspectIdentModule { }

export { SfeIpInspectIdentModule };
