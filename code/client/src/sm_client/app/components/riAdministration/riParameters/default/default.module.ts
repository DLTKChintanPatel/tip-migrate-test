import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { defaultState } from './default.state';
import { Default } from './default.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';
import { CountryCodeFindFormModule } from '../../../../components/common/findFormAngular/countryCodeFindForm/countryCodeFindForm.module';


@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    CommonModule,
    TipAttributeDirectivesModule,
    CountryCodeFindFormModule,
    UIRouterModule.forChild({
      states: [
        defaultState
      ]
    }),
  ],
  declarations: [Default]
})
class DefaultModule { }

export { DefaultModule };
