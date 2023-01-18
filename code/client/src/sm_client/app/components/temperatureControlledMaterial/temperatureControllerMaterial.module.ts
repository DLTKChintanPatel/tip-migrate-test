import { NgModule } from "@angular/core";
import { TcmNotificationTemplateModule } from '../temperatureControlledMaterial/tcmNotificationTemplate/tcmNotificationTemplate.module'
import { ViewTransactionsModule } from "./viewTransactionsAngular/viewTransactions.module";
import { TcmTransactionOutModule } from "./tcmTransactionOutAngular/tcmTransactionOut.module";
import { TcmTransactionInModule } from "./tcmTransactionInAngular/tcmTransactionIn.module";

@NgModule({
  imports: [
    TcmNotificationTemplateModule,
    ViewTransactionsModule,
    TcmTransactionOutModule,
    TcmTransactionInModule,
  ],
  entryComponents: []
})
class TemperatureControllerMaterialModule { }

export { TemperatureControllerMaterialModule };
