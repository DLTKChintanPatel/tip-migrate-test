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
import { NonConformanceModuleModule } from "../../../common/moduleSetupAngular/nonConformanceModule/nonConformanceModule.module";
import { SerialNumberModuleModule } from "../../../common/moduleSetupAngular/serialNumberModule/serialNumberModule.module";
import { ReceivingInspectionModuleModule } from "../../../common/moduleSetupAngular/receivingInspectionModule/receivingInspectionModule.module";
import { ShopFloorExecutionModuleModule } from '../../../common/moduleSetupAngular/shopFloorExecutionModule/shopFloorExecutionModule.module';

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
