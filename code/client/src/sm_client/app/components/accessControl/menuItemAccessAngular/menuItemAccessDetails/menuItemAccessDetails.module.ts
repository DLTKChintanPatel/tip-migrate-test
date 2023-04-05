import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { FormsModule } from "@angular/forms";
import { MenuItemAccessDetails }  from './menuItemAccessDetails.component';
import { menuItemAccessDetailsState } from './menuItemAccessDetails.state';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipDownloadFileModule } from "../../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { AccessControlModuleModule } from "../../../common/moduleSetupAngular/accessControlModule/accessControlModule.module";
import { AdvProductQualityModuleModule } from "../../../common/moduleSetupAngular/advProductQualityModule/advProductQualityModule.module";
import { AuditManagementModuleModule } from "../../../common/moduleSetupAngular/auditManagementModule/auditManagementModule.module";
import { ChangeManagementModuleModule } from "../../../common/moduleSetupAngular/changeManagementModule/changeManagementModule.module";
import { ComplaintHandlingModuleModule } from "../../../common/moduleSetupAngular/complaintHandlingModule/complaintHandlingModule.module";
import { CorrectiveActionModuleModule } from "../../../common/moduleSetupAngular/correctiveActionModule/correctiveActionModule.module";
import { DocumentManagementModuleModule } from "../../../common/moduleSetupAngular/documentManagementModule/documentManagementModule.module";
import { FailureModeEffectsModuleModule } from "../../../common/moduleSetupAngular/failureModeEffectsModule/failureModeEffectsModule.module";
import { TrainingManagementModuleModule } from "../../../common/moduleSetupAngular/trainingManagementModule/trainingManagementModule.module";
import { StatisticalProcessControlModuleModule } from "../../../common/moduleSetupAngular/statisticalProcessControlModule/statisticalProcessControlModule.module";
import { SupplierRatingModuleModule } from "../../../common/moduleSetupAngular/supplierRatingModule/supplierRatingModule.module";
import { TemperatureControlledInventoryModuleModule } from "../../../common/moduleSetupAngular/temperatureControlledInventoryModule/temperatureControlledInventoryModule.module";
import { RiskManagementModuleModule } from "../../../common/moduleSetupAngular/riskManagementModule/riskManagementModule.module";
import { GageAndToolModuleModule } from "../../../common/moduleSetupAngular/gageAndToolModule/gageAndToolModule.module";
import { InProcessInspectionModuleModule } from "../../../common/moduleSetupAngular/inProcessInspectionModule/inProcessInspectionModule.module";
import { MasterDataModuleModule } from "../../../common/moduleSetupAngular/masterDataModule/masterDataModule.module";
import { NonConformanceModuleModule } from "../../../common/moduleSetupAngular/nonConformanceModule/nonConformanceModule.module";
import { SerialNumberModuleModule } from "../../../common/moduleSetupAngular/serialNumberModule/serialNumberModule.module";
import { ReceivingInspectionModuleModule } from "../../../common/moduleSetupAngular/receivingInspectionModule/receivingInspectionModule.module";
import { ShopFloorExecutionModuleModule } from "../../../common/moduleSetupAngular/shopFloorExecutionModule/shopFloorExecutionModule.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    TipDownloadFileModule,
    AccessControlModuleModule,
    AdvProductQualityModuleModule,
    AuditManagementModuleModule,
    ChangeManagementModuleModule,
    ComplaintHandlingModuleModule,
    CorrectiveActionModuleModule,
    DocumentManagementModuleModule,
    FailureModeEffectsModuleModule,
    TrainingManagementModuleModule,
    TemperatureControlledInventoryModuleModule,
    SupplierRatingModuleModule,
    StatisticalProcessControlModuleModule,
    RiskManagementModuleModule,
    GageAndToolModuleModule,
    InProcessInspectionModuleModule,
    MasterDataModuleModule,
    NonConformanceModuleModule,
    SerialNumberModuleModule,
    ReceivingInspectionModuleModule,
    ShopFloorExecutionModuleModule,
    UIRouterModule.forChild({
      states: [
        menuItemAccessDetailsState
      ]
    }),
  ],
  declarations: [ MenuItemAccessDetails ],
  entryComponents: []
})
class MenuItemAccessDetailsModule { }

export { MenuItemAccessDetailsModule };
