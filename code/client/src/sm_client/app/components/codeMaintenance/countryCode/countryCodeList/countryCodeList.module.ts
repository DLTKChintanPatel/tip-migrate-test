import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { countryCodeListState } from './countryCodeList.state';
import { CountryCodeList } from './countryCodeList.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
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
