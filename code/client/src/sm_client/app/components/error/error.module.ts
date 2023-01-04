import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { FormsModule } from "@angular/forms";
import { errorState } from "./error.state";
import { ErrorComponent } from "./error.component";

@NgModule({
  imports: [
      FormsModule,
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