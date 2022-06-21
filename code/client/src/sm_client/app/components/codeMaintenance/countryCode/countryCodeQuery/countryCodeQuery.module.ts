import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { countryCodeQueryState } from './countryCodeQuery.state';
import { CountryCodeQuery } from './countryCodeQuery.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { ToolTypeFindFormModule } from '../../../common/findFormAngular/toolTypeFindForm/toolTypeFindForm.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DxCheckBoxModule,
    TipAttributeDirectivesModule,
    ToolTypeFindFormModule,
    UIRouterModule.forChild({
      states: [
        countryCodeQueryState
      ]
    }),
  ],
  declarations: [CountryCodeQuery]
})
class CountryCodeQueryModule { }

export { CountryCodeQueryModule };
