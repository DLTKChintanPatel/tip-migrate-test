import { NgModule } from "@angular/core";
import { TcmNotificationTemplateModule } from '../temperatureControlledMaterial/tcmNotificationTemplate/tcmNotificationTemplate.module'
// import { ViewTransactionsModule } from "./viewTransactionsAngular/viewTransactions.module";
import { TcmTransactionOutModule } from "./tcmTransactionOutAngular/tcmTransactionOut.module";
import { ImSetupModule } from "./imSetup/imSetup.module";

@NgModule({
  imports: [
    TcmNotificationTemplateModule,
    // ViewTransactionsModule,
    TcmTransactionOutModule
  ],
  entryComponents: []
})
class TemperatureControllerMaterialModule { }

export { TemperatureControllerMaterialModule };
