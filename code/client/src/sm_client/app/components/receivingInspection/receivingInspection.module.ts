import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { BrowserModule } from '@angular/platform-browser';
import { ClauseToCommonCritModule } from "./clauseToCommonCrit/clauseToCommonCrit.module";
import { CommodityToCommonCritModule } from "./commodityToCommonCrit/commodityToCommonCrit.module";
import { RiProcessModule } from "./riProcess/riProcess.module";
import { RiFaiReportModule } from "./riReports/riFaiReport/riFaiReport.module";
import { RiLotCertificationLetterModule } from "./riReports/riLotCertificationLetter/riLotCertificationLetter.module";
import { RiWarningModule } from "./riReports/riWarning/riWarning.module";
import { PartGroupToCommonRelationModule } from "./partGroupToCommonCrit/riPartGroupToCommonRelation.module";
import { GridModule } from "../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { PartNumberFindFormModule } from "../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { ManufacturerFindFormModule } from "../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.module";
import { PartFamilyFindFormModule } from "../common/findFormAngular/partFamilyFindForm/partFamilyFindForm.module";
import { OperationFindFormModule } from "../common/findFormAngular/operationFindForm/operationFindForm.module";
import { PartGroupFindFormModule } from "../common/findFormAngular/partGroupFindForm/partGroupFindForm.module";
import { CommodityFindFormModule } from "../common/findFormAngular/commodityFindForm/commodityFindForm.module";
import { WarehouseFindFormModule } from "../common/findFormAngular/warehouseFindForm/warehouseFindForm.module";
import { SupplierFindFormModule } from "../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { CustomerFindFormModule } from "../common/findFormAngular/customerFindForm/customerFindForm.module";
// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ReceivingInspection } from "./receivingInspection.component";
import { FormsModule } from "@angular/forms";
import { ReceivingInspectionListModule } from "./receivingInspectionList/receivingInspectionList.module";
import { DataSegmentFindFormModule } from "../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { ReceivingInspectionIdentificationModule } from "./receivingInspectionIdentification/receivingInspectionIdentification.module";
import { NonTraceableResultModule } from "./receivingInspectionResult/nonTraceableResult/nonTraceableResult.module";
import { TraceableResultModule } from "./receivingInspectionResult/traceableResult/traceableResult.module";
import { RIInitiationModule } from "./receivingInspectionModals/RIInitiation/RIInitiation.module";
import { RiSelectSIModule } from "./receivingInspectionModals/riSelectSI/riSelectSI.module";
import { RISerialNumberModule } from "./receivingInspectionModals/RISerialNumber/RISerialNumber.module";
import { RITraceabilityModule } from "./receivingInspectionModals/RITraceability/RITraceability.module";
import { RiNcHistoryModule } from "./receivingInspectionModals/RiNcHistory/RiNcHistory.module";
import { RISkipLotModule } from "./receivingInspectionModals/RISkipLot/RISkipLot.module";
import { RIInventoryMasterModule } from "./receivingInspectionModals/RIInventoryMaster/RIInventoryMaster.module";
import { SourceCreateModule } from "../sourceInspection/sourceCreate/sourceCreate.module";
import { InspectionLevelToLotQtyModule } from "./inspectionLevelToLotQty/inspectionLevelToLotQty.module";
import { TipEmailReportModule } from "../tipBasicComponents/tip-email-report/tip-email-report.module";
import { TipDownloadFileModule } from "../tipBasicComponents/tip-download-file/tip-download-file.module";
import { RiTraceableElementSelectModule } from "./receivingInspectionModals/riTraceableElementSelect/riTraceableElementSelect.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
// TipNavigationBarModule import removed - invalid reference

@NgModule({
    imports: [
        BrowserModule,
        FormsModule,
        TipTrimSpaceModule,
        RiProcessModule,
        RiFaiReportModule,
        RiLotCertificationLetterModule,
        RiWarningModule,
        PartGroupToCommonRelationModule,
        ClauseToCommonCritModule,
        CommodityToCommonCritModule,
        GridModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        DxTextBoxModule,
        PartNumberFindFormModule,
        ManufacturerFindFormModule,
        PartFamilyFindFormModule,
        OperationFindFormModule,
        PartGroupFindFormModule,
        CommodityFindFormModule,
        WarehouseFindFormModule,
        SupplierFindFormModule,
        CustomerFindFormModule,
        DataSegmentFindFormModule,
        TraceableResultModule,
        TipEmailReportModule,
        TipDownloadFileModule,
        // MIGRATION: Angular Router will be configured separately,
        ReceivingInspectionListModule,
        ReceivingInspectionIdentificationModule,
        NonTraceableResultModule,
        RIInitiationModule,
        RiSelectSIModule,
        RISerialNumberModule,
        RITraceabilityModule,
        RISkipLotModule,
        RiNcHistoryModule,
        RIInventoryMasterModule,
        SourceCreateModule,
        InspectionLevelToLotQtyModule,
        RiTraceableElementSelectModule,
        TipAttributeDirectivesModule,
        ReceivingInspection
    ]
})
class ReceivingInspectionModule { }

export { ReceivingInspectionModule };
