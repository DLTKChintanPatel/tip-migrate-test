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
import { TrainingManagementModuleModule } from "../../../common/moduleSetupAngular/trainingManagementModule/trainingManagementModule.module";
import { StatisticalProcessControlModuleModule } from "../../../common/moduleSetupAngular/statisticalProcessControlModule/statisticalProcessControlModule.module";
import { SupplierRatingModuleModule } from "../../../common/moduleSetupAngular/supplierRatingModule/supplierRatingModule.module";
import { TemperatureControlledInventoryModuleModule } from "../../../common/moduleSetupAngular/temperatureControlledInventoryModule/temperatureControlledInventoryModule.module";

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
    TrainingManagementModuleModule,
    TemperatureControlledInventoryModuleModule,
    SupplierRatingModuleModule,
    StatisticalProcessControlModuleModule,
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
