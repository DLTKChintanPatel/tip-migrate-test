import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
import { RouterModule } from "@angular/router";
import { AuditListComponent } from "./auditList.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { QueryBuilderModule } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.module";
import { TipPivotGridModule } from "src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        GridModule, QueryBuilderModule,
        TipPivotGridModule,
        AuditListComponent
    ],
})
export class AuditListModule {}
