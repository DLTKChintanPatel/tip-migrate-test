import { NgModule } from "@angular/core";
import { TcmNotificationTemplateModule } from '../temperatureControlledMaterial/tcmNotificationTemplate/tcmNotificationTemplate.module'
import { ViewTransactionsModule } from "./viewTransactionsAngular/viewTransactions.module";

@NgModule({
  imports: [
    TcmNotificationTemplateModule,
    ViewTransactionsModule
  ],
  entryComponents: []
})
class TemperatureControllerMaterialModule { }

export { TemperatureControllerMaterialModule };