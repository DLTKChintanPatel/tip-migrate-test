import { NgModule } from "@angular/core";
import { TcmNotificationTemplateModule } from '../temperatureControlledMaterial/tcmNotificationTemplate/tcmNotificationTemplate.module'
import { ViewTransactionsModule } from "./viewTransactionsAngular/viewTransactions.module";
import { TcmTransactionOutModule } from "./tcmTransactionOutAngular/tcmTransactionOut.module";
import { TcmWorkOrderRelationModule } from "./tcmWorkOrderRelationAngular/tcmWorkOrderRelation.module";

@NgModule({
  imports: [
    TcmNotificationTemplateModule,
    ViewTransactionsModule,
    TcmTransactionOutModule,
    TcmWorkOrderRelationModule
  ],
  entryComponents: []
})
class TemperatureControllerMaterialModule { }

export { TemperatureControllerMaterialModule };
