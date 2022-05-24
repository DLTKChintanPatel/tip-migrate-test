import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { countryCodeFormViewState } from './countryCodeFormView.state';
import { CountryCodeFormView } from './countryCodeFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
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
