import { NgModule } from "@angular/core";
import { TcmNotificationTemplateModule } from '../temperatureControlledMaterial/tcmNotificationTemplate/tcmNotificationTemplate.module'
import { TcmTransactionOutModule } from "./tcmTransactionOutAngular/tcmTransactionOut.module";
import { TcmTransactionInModule } from "./tcmTransactionInAngular/tcmTransactionIn.module";

@NgModule({
  imports: [
    TcmNotificationTemplateModule,
    TcmTransactionOutModule,
    TcmTransactionInModule,
  ],
  entryComponents: []
})
class TemperatureControllerMaterialModule { }

export { TemperatureControllerMaterialModule };