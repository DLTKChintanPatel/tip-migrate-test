import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { FormsModule } from "@angular/forms";
import { BrowserModule } from '@angular/platform-browser';
// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ReceivingInspectionIdentification } from "./receivingInspectionIdentification.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { QueryBuilderModule } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { TipPivotGridModule } from "src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";
import { TipAdminUiDrawerModule } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipQaUiModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipZoomMemoFormModule } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module";
import { TipValidationTypeInfoModule } from "src/sm_client/app/components/tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module";
import { DataSegmentFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { PartCriticalityFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.module";
import { WarehouseFindFormModule } from "src/sm_client/app/components/common/findFormAngular/warehouseFindForm/warehouseFindForm.module";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { ProgramFindFormModule } from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.module";
import { FactoryFindFormModule } from "src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { ContractFindFormModule } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.module";
import { ProjectFindFormModule } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { TipModelNumberInfoFormModule } from "src/sm_client/app/components/common/tipModelNumberInfoForm/tipModelNumberInfoForm.module";
import { RiAuditTrailModule } from "../receivingInspectionModals/RiAuditTrail/RiAuditTrail.module";
import { ReceivingInspectionCriteriaModule } from "../receivingInspectionCriteria/receivingInspectionCriteria.module";
import { RISerialNumberModule } from "../receivingInspectionModals/RISerialNumber/RISerialNumber.module";
import { RITraceabilityModule } from "../receivingInspectionModals/RITraceability/RITraceability.module";
import { PartGroupFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partGroupFindForm/partGroupFindForm.module";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        BrowserModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately,
        GridModule,
        TipAttributeDirectivesModule,
        TipAdminUiDrawerModule,
        TipQaUiModule,
        TipUiSortableModule,
        TipZoomMemoFormModule,
        TipValidationTypeInfoModule,
        PartGroupFindFormModule,
        DataSegmentFindFormModule,
        PartCriticalityFindFormModule,
        LocationFindFormModule,
        WarehouseFindFormModule,
        ProgramFindFormModule,
        FactoryFindFormModule,
        ContractFindFormModule,
        ProjectFindFormModule,
        TipInfoDrilldownModule,
        LoginIdFindFormModule,
        TipModelNumberInfoFormModule,
        RiAuditTrailModule,
        ReceivingInspectionCriteriaModule,
        DataSegmentFindFormModule,
        RISerialNumberModule,
        RITraceabilityModule,
        ReceivingInspectionIdentification
    ],
})
class ReceivingInspectionIdentificationModule { }

export { ReceivingInspectionIdentificationModule };
