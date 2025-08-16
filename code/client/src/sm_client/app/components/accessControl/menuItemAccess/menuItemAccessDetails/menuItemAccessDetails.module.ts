import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { FormsModule } from "@angular/forms";
import { MenuItemAccessDetails }  from './menuItemAccessDetails.component';
import { menuItemAccessDetailsState } from './menuItemAccessDetails.state';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipDownloadFileModule } from "../../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { AccessControlModule } from "../../../common/moduleSetupAngular/accessControlModule/accessControlModule.module";
import { AdvProductQualityModule } from "../../../common/moduleSetupAngular/advProductQualityModule/advProductQualityModule.module";
import { AuditManagementModule } from "../../../common/moduleSetupAngular/auditManagementModule/auditManagementModule.module";
import { ChangeManagementModule } from "../../../common/moduleSetupAngular/changeManagementModule/changeManagementModule.module";
import { ComplaintHandlingModule } from "../../../common/moduleSetupAngular/complaintHandlingModule/complaintHandlingModule.module";
import { CorrectiveActionModule } from "../../../common/moduleSetupAngular/correctiveActionModule/correctiveActionModule.module";
import { DocumentManagementModule } from "../../../common/moduleSetupAngular/documentManagementModule/documentManagementModule.module";
import { FailureModeEffectsModule } from "../../../common/moduleSetupAngular/failureModeEffectsModule/failureModeEffectsModule.module";
import { TrainingManagementModule } from "../../../common/moduleSetupAngular/trainingManagementModule/trainingManagementModule.module";
import { StatisticalProcessControlModule } from "../../../common/moduleSetupAngular/statisticalProcessControlModule/statisticalProcessControlModule.module";
import { SupplierRatingModule } from "../../../common/moduleSetupAngular/supplierRatingModule/supplierRatingModule.module";
import { TemperatureControlledInventoryModule } from "../../../common/moduleSetupAngular/temperatureControlledInventoryModule/temperatureControlledInventoryModule.module";
import { RiskManagementModule } from "../../../common/moduleSetupAngular/riskManagementModule/riskManagementModule.module";
import { GageAndToolModule } from "../../../common/moduleSetupAngular/gageAndToolModule/gageAndToolModule.module";
import { InProcessInspectionModule } from "../../../common/moduleSetupAngular/inProcessInspectionModule/inProcessInspectionModule.module";
import { NonConformanceModule } from "../../../common/moduleSetupAngular/nonConformanceModule/nonConformanceModule.module";
import { SerialNumberModule } from "../../../common/moduleSetupAngular/serialNumberModule/serialNumberModule.module";
import { ReceivingInspectionModule } from "../../../common/moduleSetupAngular/receivingInspectionModule/receivingInspectionModule.module";
import { ShopFloorExecutionModule } from "../../../common/moduleSetupAngular/shopFloorExecutionModule/shopFloorExecutionModule.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    TipDownloadFileModule,
    AccessControlModule,
    AdvProductQualityModule,
    AuditManagementModule,
    ChangeManagementModule,
    ComplaintHandlingModule,
    CorrectiveActionModule,
    DocumentManagementModule,
    FailureModeEffectsModule,
    TrainingManagementModule,
    TemperatureControlledInventoryModule,
    SupplierRatingModule,
    StatisticalProcessControlModule,
    RiskManagementModule,
    GageAndToolModule,
    InProcessInspectionModule,
    NonConformanceModule,
    SerialNumberModule,
    ReceivingInspectionModule,
    ShopFloorExecutionModule,
    UIRouterModule.forChild({
      states: [
        menuItemAccessDetailsState
      ]
    }),
  ],
  declarations: [ MenuItemAccessDetails ],
  
})
class MenuItemAccessDetailsModule { }

export { MenuItemAccessDetailsModule };
