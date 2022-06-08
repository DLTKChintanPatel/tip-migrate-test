import { NgModule } from "@angular/core";

import { BrowserModule } from '@angular/platform-browser';
import { MachineCodeModule } from './machineCode/machineCode.module';
import { CountryCodeModule } from "./countryCode/countryCode.module";
import { PartCriticalityCodeModule } from "./partCriticalityCode/partCriticalityCode.module";
import { ActionModule } from "./action/action.module";
import { MDCategoryCodeModule } from "./mdCategoryCode/mdCategoryCode.module";
import { DefectCodeModule } from "./defectCode/defectCode.module";
import { ComplaintCodeModule } from "./complaintCode/complaintCode.module";
import { DesignAuthorityModule } from "./designAuthority/designAuthority.module";
import { FactoryCodeModule } from "./factoryCode/factoryCode.module";
import { EndUsePartModelModule } from "./endUsePartModel/endUsePartModel.module";

@NgModule({
  imports: [
    BrowserModule,
    MachineCodeModule,
    CountryCodeModule,
    PartCriticalityCodeModule,
    ActionModule,
    MDCategoryCodeModule,
    DefectCodeModule,
    ComplaintCodeModule,
    DesignAuthorityModule,
    FactoryCodeModule,
    EndUsePartModelModule
  ],
  entryComponents: []
})
class CodeMaintenanceModule { }

export { CodeMaintenanceModule };
