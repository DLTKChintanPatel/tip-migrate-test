import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';;
import { RiMaintenanceList } from "./riMaintenanceList.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { RiMaintenanceListState } from ...;
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        GridModule,QueryBuilderModule,
        TipAttributeDirectivesModule,
        DxCheckBoxModule,
    ],
    declarations: [RiMaintenanceList]
})
class RiMaintenanceListModule { }

export { RiMaintenanceListModule };
