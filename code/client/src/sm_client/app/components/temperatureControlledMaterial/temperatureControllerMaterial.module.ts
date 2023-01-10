import { NgModule } from "@angular/core";
import { TcmNotificationTemplateModule } from '../temperatureControlledMaterial/tcmNotificationTemplate/tcmNotificationTemplate.module'
import { TcmTransactionOutModule } from "./tcmTransactionOutAngular/tcmTransactionOut.module";

@NgModule({
  imports: [
    TcmNotificationTemplateModule,
    TcmTransactionOutModule
  ],
  entryComponents: []
})
class TemperatureControllerMaterialModule { }

export { TemperatureControllerMaterialModule };