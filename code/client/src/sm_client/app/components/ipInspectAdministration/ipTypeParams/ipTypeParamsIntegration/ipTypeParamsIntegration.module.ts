import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed

// MIGRATION: Replacing UI-Router with Angular Router
//
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
//
// MIGRATION: Standalone components now import their own dependencies
@NgModule({
    imports: [
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
  }
]),
    ],
})
export class IptypeparamsintegrationModule {}