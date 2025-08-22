import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { MenuItemAccessDetails }  from './menuItemAccessDetails.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { AccessControlModuleModule } from "src/sm_client/app/components/common/moduleSetupAngular/accessControlModule/accessControlModule.module";
import { AdvProductQualityModuleModule } from "src/sm_client/app/components/common/moduleSetupAngular/advProductQualityModule/advProductQualityModule.module";
import { AuditManagementModuleModule } from "src/sm_client/app/components/common/moduleSetupAngular/auditManagementModule/auditManagementModule.module";
import { ChangeManagementModuleModule } from "src/sm_client/app/components/common/moduleSetupAngular/changeManagementModule/changeManagementModule.module";
import { ComplaintHandlingModuleModule } from "src/sm_client/app/components/common/moduleSetupAngular/complaintHandlingModule/complaintHandlingModule.module";
import { CorrectiveActionModuleModule } from "src/sm_client/app/components/common/moduleSetupAngular/correctiveActionModule/correctiveActionModule.module";
import { DocumentManagementModuleModule } from "src/sm_client/app/components/common/moduleSetupAngular/documentManagementModule/documentManagementModule.module";
import { FailureModeEffectsModuleModule } from "src/sm_client/app/components/common/moduleSetupAngular/failureModeEffectsModule/failureModeEffectsModule.module";
import { TrainingManagementModuleModule } from "src/sm_client/app/components/common/moduleSetupAngular/trainingManagementModule/trainingManagementModule.module";
import { StatisticalProcessControlModuleModule } from "src/sm_client/app/components/common/moduleSetupAngular/statisticalProcessControlModule/statisticalProcessControlModule.module";
import { SupplierRatingModuleModule } from "src/sm_client/app/components/common/moduleSetupAngular/supplierRatingModule/supplierRatingModule.module";
import { TemperatureControlledInventoryModuleModule } from "src/sm_client/app/components/common/moduleSetupAngular/temperatureControlledInventoryModule/temperatureControlledInventoryModule.module";
import { RiskManagementModuleModule } from "src/sm_client/app/components/common/moduleSetupAngular/riskManagementModule/riskManagementModule.module";
import { GageAndToolModuleModule } from "src/sm_client/app/components/common/moduleSetupAngular/gageAndToolModule/gageAndToolModule.module";
import { InProcessInspectionModuleModule } from "src/sm_client/app/components/common/moduleSetupAngular/inProcessInspectionModule/inProcessInspectionModule.module";
import { NonConformanceModuleModule } from "src/sm_client/app/components/common/moduleSetupAngular/nonConformanceModule/nonConformanceModule.module";
import { SerialNumberModuleModule } from "src/sm_client/app/components/common/moduleSetupAngular/serialNumberModule/serialNumberModule.module";
import { ReceivingInspectionModuleModule } from "src/sm_client/app/components/common/moduleSetupAngular/receivingInspectionModule/receivingInspectionModule.module";
import { ShopFloorExecutionModuleModule } from 'src/sm_client/app/components/common/moduleSetupAngular/shopFloorExecutionModule/shopFloorExecutionModule.module';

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
        NonConformanceModuleModule,
        SerialNumberModuleModule,
        ReceivingInspectionModuleModule,
        ShopFloorExecutionModuleModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        MenuItemAccessDetails
    ],
})
class MenuItemAccessDetailsModule { }

export { MenuItemAccessDetailsModule };
