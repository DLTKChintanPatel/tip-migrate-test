import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import {IpInspectIdent} from "./ipInspectIdent.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {IpInspectIdentState} from [state file];
import {ProgramFindFormModule} from "../../common/findFormAngular/programFindForm/programFindForm.module";
import { DataSegmentFindFormModule } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import {PartNumberFindFormModule} from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import {CommodityFindFormModule} from "../../common/findFormAngular/commodityFindForm/commodityFindForm.module";
import {PartGroupFindFormModule} from "../../common/findFormAngular/partGroupFindForm/partGroupFindForm.module";
import {ProjectFindFormModule} from "../../common/findFormAngular/projectFindForm/projectFindForm.module";
import {ContractFindFormModule} from "../../common/findFormAngular/contractFindForm/contractFindForm.module";
import {WorkCenterFindFormModule} from "../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import {WorkOrderFindFormModule} from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import {WarehouseFindFormModule} from "../../common/findFormAngular/warehouseFindForm/warehouseFindForm.module";
import {FactoryFindFormModule} from "../../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import {TipAttributeDirectivesModule} from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipAuditTrailModule } from "../../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipAdminUiDrawerModule } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipQaUiLabelModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui-label/tip-qa-ui-label.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import {LocationFindFormModule} from "../../common/findFormAngular/locationFindForm/locationFindForm.module";
import {IpInspectIdentService} from "./ipInspectIdent.service";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { TipValidationTypeInfoModule } from "src/sm_client/app/components/tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        ProgramFindFormModule,PartNumberFindFormModule,
        CommodityFindFormModule,
        PartGroupFindFormModule,
        ProjectFindFormModule,
        ContractFindFormModule,
        WorkCenterFindFormModule,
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
    providers: [IpInspectIdentService],
    declarations: [IpInspectIdent],})
class IpInspectIdentModule { }

export { IpInspectIdentModule };
