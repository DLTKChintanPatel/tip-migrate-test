import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { countryCodeFormViewState } from './countryCodeFormView.state';
import { CountryCodeFormView } from './countryCodeFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { TipQaUiModule } from '../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
	  GenericCodeMaintenanceFormViewModule,
    TipQaUiModule,
    BrowserModule,
    CommonModule,
    UIRouterModule.forChild({
      states: [
        countryCodeFormViewState
      ]
    }),
  ],
  declarations: [CountryCodeFormView]
})
class CountryCodeFormViewModule { }

export { CountryCodeFormViewModule };
