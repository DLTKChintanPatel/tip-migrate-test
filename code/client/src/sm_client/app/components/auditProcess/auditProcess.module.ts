import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { auditProcessState } from "./auditProcess.state";
import { GridModule } from "../tipBasicComponents/grid/grid.module";
import { AuditProcessComponent } from "./auditProcess.component";
import { AuditListModule } from "./auditList/auditList.module";
import { AuditIdentificationModule } from "./auditIdentification/auditIdentification.module";
import { TipInfoDrilldownModule } from "../common/tipInfoDrilldown/tipInfoDrilldown.module";

@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [auditProcessState]
        }),
        GridModule,
        AuditListModule,
        AuditIdentificationModule,
        TipInfoDrilldownModule,
    ],
    declarations: [AuditProcessComponent]
})
class AuditProcessModule {};
export { AuditProcessModule };