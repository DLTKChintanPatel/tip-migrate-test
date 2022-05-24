import {FormsModule}   from '@angular/forms';
import {CommonModule} from "@angular/common";
import {NgModule} from "@angular/core";
import {UIRouterModule} from "@uirouter/angular";

import {countryCodeAngularState} from './countryCodeAngularState';
import { CountryCodeAngular } from './countryCodeAngular.component';

export let COUNTRY_CODE_ANGULAR_STATES = [countryCodeAngularState];

/** The NgModule for Contacts feature */
@NgModule({
  imports: [
      CommonModule,
      FormsModule,
      UIRouterModule.forChild({ states: COUNTRY_CODE_ANGULAR_STATES })
  ],
  declarations: [CountryCodeAngular],
})
class CountryCodeAngularModule {}

export {CountryCodeAngularModule};
