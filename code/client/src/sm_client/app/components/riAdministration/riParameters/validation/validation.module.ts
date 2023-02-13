import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { validationState } from './validation.state';
import { Validation } from './validation.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';


@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        validationState
      ]
    }),
  ],
  declarations: [Validation]
})
class ValidationModule { }

export { ValidationModule };
