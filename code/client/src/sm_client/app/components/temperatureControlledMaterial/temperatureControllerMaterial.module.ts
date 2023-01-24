import { NgModule } from "@angular/core";
import { TcmNotificationTemplateModule } from '../temperatureControlledMaterial/tcmNotificationTemplate/tcmNotificationTemplate.module'
import { ViewTransactionsModule } from "./viewTransactionsAngular/viewTransactions.module";
import { TcmTransactionOutModule } from "./tcmTransactionOutAngular/tcmTransactionOut.module";
import { TcmTransactionInModule } from "./tcmTransactionInAngular/tcmTransactionIn.module";
import { ViewAllocationsModule } from "./viewAllocations/viewAllocations.module";
import { TcmWorkOrderRelationModule } from "./tcmWorkOrderRelationAngular/tcmWorkOrderRelation.module";
import { ImSetupModule } from "./imSetup/imSetup.module";
import { InventoryMasterModule } from "./inventoryMasterAngular/inventoryMaster.module";

@NgModule({
  imports: [
    TcmNotificationTemplateModule,
    ViewTransactionsModule,
    TcmTransactionOutModule,
    TcmTransactionInModule,
    ViewAllocationsModule,
    TcmWorkOrderRelationModule,
    ImSetupModule,
    InventoryMasterModule,
  ],
  entryComponents: []
})
class TemperatureControllerMaterialModule { }

export { TemperatureControllerMaterialModule };
