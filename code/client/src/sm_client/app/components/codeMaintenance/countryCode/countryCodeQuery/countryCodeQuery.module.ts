import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { countryCodeQueryState } from './countryCodeQuery.state';
import { CountryCodeQuery } from './countryCodeQuery.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.module";
import { GenericCodeMaintenanceQueryButtonRowModule } from "../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.module";
import { CountryCodeFindFormModule } from "../../../common/findFormAngular/countryCodeFindForm/countryCodeFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceQueryModule,
    GenericCodeMaintenanceQueryButtonRowModule,
    CountryCodeFindFormModule,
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
