import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { offlineAuditState } from "./offlineAudit.state";
import { OfflineAuditComponent } from "./offlineAudit.component";

@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [offlineAuditState]
        }),
    ],
    declarations: [OfflineAuditComponent]
})
class OfflineAuditModule { };
export { OfflineAuditModule };