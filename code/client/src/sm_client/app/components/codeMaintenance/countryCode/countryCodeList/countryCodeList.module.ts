import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { countryCodeListState } from './countryCodeList.state';
import { CountryCodeList } from './countryCodeList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        countryCodeListState
      ]
    }),
  ],
  declarations: [CountryCodeList]
})
class CountryCodeListModule { }

export { CountryCodeListModule };
