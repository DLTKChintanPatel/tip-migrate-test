import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";
import {TipInfoDrilldownModule} from "../../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import {ProgramFindFormModule} from "../../../common/findFormAngular/programFindForm/programFindForm.module";
import {LoginIdFindFormModule} from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { DataSegmentFindFormModule } from "../../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import {PartNumberFindFormModule} from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import {CommodityFindFormModule} from "../../../common/findFormAngular/commodityFindForm/commodityFindForm.module";
import {PartGroupFindFormModule} from "../../../common/findFormAngular/partGroupFindForm/partGroupFindForm.module";
import {ProductGroupFindFormModule} from "../../../common/findFormAngular/productGroupFindForm/productGroupFindForm.module";
import {ProductSubGroupFindFormModule} from "../../../common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.module";
import {ProjectFindFormModule} from "../../../common/findFormAngular/projectFindForm/projectFindForm.module";
import {ContractFindFormModule} from "../../../common/findFormAngular/contractFindForm/contractFindForm.module";
import {WorkCenterFindFormModule} from "../../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import {CustomerFindFormModule} from "../../../common/findFormAngular/customerFindForm/customerFindForm.module";
import {AlternatePartFindFormModule} from "../../../common/findFormAngular/alternatePartFindForm/alternatePartFindForm.module";
import {PartCriticalityFindFormModule} from "../../../common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.module";
import {FracasIdentifierFindFormModule} from "../../../common/findFormAngular/fracasIdentifierFindForm/fracasIdentifierFindForm.module";
import {WorkOrderFindFormModule} from "../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import {WarehouseFindFormModule} from "../../../common/findFormAngular/warehouseFindForm/warehouseFindForm.module";
import {FactoryFindFormModule} from "../../../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import {TipAttributeDirectivesModule} from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipAuditTrailModule } from "../../../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { TipUiSortableModule } from "../../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipAdminUiDrawerModule } from "../../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipQaUiLabelModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui-label/tip-qa-ui-label.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import {LocationFindFormModule} from "../../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { TipZoomMemoFormModule } from "../../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { TipValidationTypeInfoModule } from "../../../tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module";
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
