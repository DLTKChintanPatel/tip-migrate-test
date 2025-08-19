import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { smSupplierRecoveryState } from ...;

@NgModule({
    imports: [
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
})
export class SmSupplierRecoveryModule {}
