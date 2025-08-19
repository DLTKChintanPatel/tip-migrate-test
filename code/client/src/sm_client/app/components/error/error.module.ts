import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
// MIGRATION: State files will be converted to Angular Router routes
// import { errorState } from ...;
import { ErrorComponent } from "./error.component";
import { CommonModule } from "@angular/common";

@NgModule({
  imports: [
      FormsModule,
      CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [ErrorComponent]
})

class ErrorModule { }

export { ErrorModule };