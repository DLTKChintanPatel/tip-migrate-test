import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { integrationState } from './integration.state';
import { Integration } from './integration.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        integrationState
      ]
    }),
  ],
  declarations: [Integration]
})
class IntegrationModule { }

export { IntegrationModule };
