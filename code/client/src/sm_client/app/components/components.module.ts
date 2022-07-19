import { NgModule } from "@angular/core";

import { BrowserModule } from '@angular/platform-browser';
import { CodeMaintenanceModule } from "./codeMaintenance/codeMaintenance.module";
import { MasterDataModule } from './masterData/masterData.module';
import { NonconformanceModule } from "./nonconformance/nonconformance.module";
import { AuditAdministrationModule } from "./auditAdministration/auditAdministration.module";
import { GtConsumablesModule } from "./gageAndTool/gtConsumable/gtConsumables.module";
import { NcVoidModule } from "./ncVoid/ncVoid.module";
import { ReceivingInspectionModule } from "./receivingInspection/receivingInspection.module";
import { RskAdministrationModule } from "./riskManagement/rskAdministration/rskAdministration.module";
import { NcEscalationModule } from "./nonconformance/ncAdministration/ncGeneral/ncEscalation/ncEscalation.module";
import { ChangeManagementModule } from "./changeManagement/changeManagement.module";
import { AdvProductQualityModule } from "./advProductQuality/advProductQuality.module";
import { CaVoidModule } from "./caVoid/caVoid.module";
import { ApqVoidModule } from "./codeMaintenance/apqVoid/apqVoid.module";
import { FmeVoidModule } from "./codeMaintenance/fmeVoid/fmeVoid.module";
import { RskVoidModule } from "./codeMaintenance/rskVoid/rskVoid.module";
import { ContractToLocationRelationModule } from "./nonconformance/ncAdministration/ncGeneral/contractToLocationRelation/contractToLocationRelation.module";


@NgModule({
  imports: [
    BrowserModule,
    CodeMaintenanceModule,
    MasterDataModule,
    NonconformanceModule,
    AuditAdministrationModule,
    GtConsumablesModule,
    NcVoidModule,
    ReceivingInspectionModule,
    RskAdministrationModule,
    NcEscalationModule,
    ChangeManagementModule,
    AdvProductQualityModule,
    CaVoidModule,
    ApqVoidModule,
    FmeVoidModule,
    RskVoidModule,
    ContractToLocationRelationModule,
  ],
  entryComponents: []
})
class ComponentModule { }

export { ComponentModule };
