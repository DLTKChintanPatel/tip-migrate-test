import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { offlineAuditState } from ...;
import { OfflineAuditComponent } from "./offlineAudit.component";

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [OfflineAuditComponent]
})
class OfflineAuditModule { };
export { OfflineAuditModule };