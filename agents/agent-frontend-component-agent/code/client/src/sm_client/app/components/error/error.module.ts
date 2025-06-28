import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { FormsModule } from "@angular/forms";
import { errorState } from "./error.state";
import { ErrorComponent } from "./error.component";
import { CommonModule } from "@angular/common";

@NgModule({
  imports: [
      FormsModule,
      CommonModule,
      UIRouterModule.forChild({
      states: [
        errorState
      ]
    }),
  ],
  declarations: [ErrorComponent]
})

class ErrorModule { }

export { ErrorModule };