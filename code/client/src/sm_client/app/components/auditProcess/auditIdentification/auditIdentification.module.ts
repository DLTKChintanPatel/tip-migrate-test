import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { auditIdentificationState } from "./auditIdentification.state";
import { AuditIdentificationComponent } from "./auditIdentification.component";

@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [auditIdentificationState]
        }),
    ],
    declarations: [AuditIdentificationComponent]
})
class AuditIdentificationModule {};
export {AuditIdentificationModule}
