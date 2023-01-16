import { NgModule } from "@angular/core";
import { TcmNotificationTemplateModule } from '../temperatureControlledMaterial/tcmNotificationTemplate/tcmNotificationTemplate.module'
import { TcmTransactionOutModule } from "./tcmTransactionOutAngular/tcmTransactionOut.module";
import { ImSetupModule } from "./imSetup/imSetup.module";

@NgModule({
  imports: [
    TcmNotificationTemplateModule,
    TcmTransactionOutModule,
    ImSetupModule,
  ],
  entryComponents: []
})
class TemperatureControllerMaterialModule { }

export { TemperatureControllerMaterialModule };