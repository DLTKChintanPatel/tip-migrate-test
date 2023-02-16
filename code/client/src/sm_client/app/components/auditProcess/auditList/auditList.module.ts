import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { auditListState } from "./auditList.state";
import { AuditListComponent } from "./auditList.component";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";
import { TipPivotGridModule } from "../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";

@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [auditListState]
        }),
        GridModule,
        QueryBuilderModule,
        TipPivotGridModule,
    ],
    declarations: [AuditListComponent]
})
class AuditListModule {};
export { AuditListModule };