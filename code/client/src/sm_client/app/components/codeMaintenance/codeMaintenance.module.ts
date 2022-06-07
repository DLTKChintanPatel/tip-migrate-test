import { NgModule } from "@angular/core";

import { BrowserModule } from '@angular/platform-browser';
import { MachineCodeModule } from './machineCode/machineCode.module';
import { CountryCodeModule } from "./countryCode/countryCode.module";
import { PartCriticalityCodeModule } from "./partCriticalityCode/partCriticalityCode.module";
import { ActionModule } from "./action/action.module";
import { BinLocationModule } from "./binLocation/binLocation.module";
import { DefectCodeModule } from "./defectCode/defectCode.module";
import { ProductGroupModule} from "./productGroup/productGroup.module"

@NgModule({
  imports: [
    BrowserModule,
    MachineCodeModule,
    CountryCodeModule,
    PartCriticalityCodeModule,
    ActionModule,
 BinLocationModule,
 DefectCodeModule,
 ProductGroupModule
  ],
  entryComponents: []
})
class CodeMaintenanceModule { }

export { CodeMaintenanceModule };
