import { NgModule } from "@angular/core";

import { BrowserModule } from '@angular/platform-browser';
import { MachineCodeModule } from './machineCode/machineCode.module';
import { CountryCodeModule } from "./countryCode/countryCode.module";
import { PartCriticalityCodeModule } from "./partCriticalityCode/partCriticalityCode.module";
import { ActionModule } from "./action/action.module";
import { DefectCodeModule } from "./defectCode/defectCode.module";
import { DesignAuthorityModule } from "./designAuthority/designAuthority.module";

@NgModule({
  imports: [
    BrowserModule,
    MachineCodeModule,
    CountryCodeModule,
    PartCriticalityCodeModule,
    ActionModule,
    DefectCodeModule,
    DesignAuthorityModule,
  ],
  entryComponents: []
})
class CodeMaintenanceModule { }

export { CodeMaintenanceModule };
