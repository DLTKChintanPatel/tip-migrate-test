import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { NcTypeSetupValidation }  from './ncTypeSetupValidation.component';
import { ncTypeSetupValidationState } from './ncTypeSetupValidation.state';
import { TipAttributeDirectivesModule } from '../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupValidationState
      ]
    }),
  ],
  declarations: [ NcTypeSetupValidation ],
  
})
class NcTypeSetupValidationModule { }

export { NcTypeSetupValidationModule };
