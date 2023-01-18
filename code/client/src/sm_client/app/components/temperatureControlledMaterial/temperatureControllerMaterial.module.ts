import { NgModule } from "@angular/core";
import { TcmNotificationTemplateModule } from '../temperatureControlledMaterial/tcmNotificationTemplate/tcmNotificationTemplate.module'
import { ViewTransactionsModule } from "./viewTransactionsAngular/viewTransactions.module";
import { TcmTransactionOutModule } from "./tcmTransactionOutAngular/tcmTransactionOut.module";
import { InventoryMasterModule } from "./inventoryMaster/inventoryMaster.module";

@NgModule({
  imports: [
    TcmNotificationTemplateModule,
    ViewTransactionsModule,
    TcmTransactionOutModule,
    InventoryMasterModule,
  ],
  entryComponents: []
})
class TemperatureControllerMaterialModule { }

export { TemperatureControllerMaterialModule };
