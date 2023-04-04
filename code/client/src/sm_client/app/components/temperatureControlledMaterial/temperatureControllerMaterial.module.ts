import { NgModule } from "@angular/core";
import { TcmNotificationTemplateModule } from '../temperatureControlledMaterial/tcmNotificationTemplate/tcmNotificationTemplate.module'
import { ViewTransactionsModule } from "./viewTransactionsAngular/viewTransactions.module";
import { TcmTransactionOutModule } from "./tcmTransactionOutAngular/tcmTransactionOut.module";
import { ViewAllocationsModule } from "./viewAllocations/viewAllocations.module";
import { ImSetupModule } from "./imSetup/imSetup.module";
import { InventoryMasterModule } from "./inventoryMaster/inventoryMaster.module";
import { TcmTransactionInModule } from "./tcmTransactionIn/tcmTransactionIn.module";
import { TcmWorkOrderRelationModule } from "./tcmWorkOrderRelation/tcmWorkOrderRelation.module";
import { MaterialAllocationModule } from "./imProcess/materialAllocation/materialAllocation.module";
import { TcmHostInventoryModule } from "./tcmHostInventory/tcmHostInventory.module";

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
    MaterialAllocationModule,
    TcmHostInventoryModule
  ],
  entryComponents: []
})
class TemperatureControllerMaterialModule { }

export { TemperatureControllerMaterialModule };
