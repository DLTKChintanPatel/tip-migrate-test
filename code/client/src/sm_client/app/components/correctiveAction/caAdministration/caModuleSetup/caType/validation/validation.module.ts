import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { caTypeValidationState } from "./validation.state";
import { CaTypeValidation } from "./validation.component";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        caTypeValidationState
      ]
    }),
  ],
  declarations: [ CaTypeValidation ],
  entryComponents: []
})
class CaTypeValidationModule { }

export { CaTypeValidationModule };
