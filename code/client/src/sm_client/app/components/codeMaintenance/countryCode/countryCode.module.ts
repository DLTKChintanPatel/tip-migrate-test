import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { CountryCodeQueryModule } from './countryCodeQuery/countryCodeQuery.module';
import { CountryCodeListModule } from './countryCodeList/countryCodeList.module';
import { CountryCodeFormViewModule } from './countryCodeFormView/countryCodeFormView.module';
import { CountryCode }  from './countryCode.component';
import { countryCodeState } from './countryCode.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        countryCodeState
      ]
    }),
    CountryCodeQueryModule,
    CountryCodeListModule,
    CountryCodeFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ CountryCode ],
  entryComponents: []
})
class CountryCodeModule { }

export { CountryCodeModule };
