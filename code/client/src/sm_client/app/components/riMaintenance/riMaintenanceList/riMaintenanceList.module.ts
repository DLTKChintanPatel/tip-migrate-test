import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';;
import { RiMaintenanceList } from "./riMaintenanceList.component";
import { RiMaintenanceListState } from "./riMaintenanceList.state";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                RiMaintenanceListState
            ]
        }),
        GridModule,
        QueryBuilderModule,
        TipAttributeDirectivesModule,
        DxCheckBoxModule,
    ],
    declarations: [RiMaintenanceList]
})
class RiMaintenanceListModule { }

export { RiMaintenanceListModule };
