import { FormsModule } from '@angular/forms';
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { BrowserModule } from '@angular/platform-browser';
import { countryCodeQueryState } from './countryCodeQuery/countryCodeQueryState';
import { CountryCodeQuery } from './countryCodeQuery/countryCodeQuery.component';
import CountryCodeList from './countryCodeList/countryCodeList.component';
import { CountryCodeFormView } from './countryCodeFormView/countryCodeFormView.component';
import { countryCodeListState } from './countryCodeList/countryCodeListState';
import { countryCodeFormViewState } from './countryCodeFormView/countryCodeFormViewState';
import { CountryCode }  from './countryCode.component';
import { countryCodeState } from './countryCodeState';
import { TipBasicComponentsModule } from '../../tipBasicComponents/tipBasicComponents.module';
import { TipAttributeDirectivesModule } from '../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CapitalizeDirective } from '../../../common/tipAttributeDirectives/capitalize/capitalize.directive'; 
import { DxCheckBoxModule } from 'devextreme-angular';
@NgModule({
  imports: [
    BrowserModule,
    CommonModule,
    FormsModule,
    TipBasicComponentsModule,
    DxCheckBoxModule,
    TipAttributeDirectivesModule,
    UIRouterModule,
    UIRouterModule.forChild({
      states: [
        countryCodeQueryState,
        countryCodeListState,
        countryCodeFormViewState,
        countryCodeState
      ]
    }),
  ],
  declarations: [CountryCodeQuery, CountryCodeList, CountryCodeFormView, CountryCode],
  entryComponents: []
})
class CountryCodeModule { }

export { CountryCodeModule };
