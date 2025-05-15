import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { PerformanceModule } from "../../../utils/performance/performance.module";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from "devextreme-angular";
import { LocationFindFormModule } from "../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { LoginIdFindFormModule } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";
import { TipPivotGridModule } from "../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";
import { NcListComponent } from "./ncList.component";
import { ncListState } from "./ncList.state";
import { MassReassCommForNcCaModule } from "../../common/massReassCommForNcCaAngular/massReassCommForNcCa.module";
import { CopyMultiNcFormModule } from "../../common/copyMultiNcForm/copyMultiNcForm.module";
import { TipConditionFormatModule } from "../../tipBasicComponents/tip-condition-format/tip-condition-format.module";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        QueryBuilderModule,
        // Import performance optimization tools
        PerformanceModule.forFeature(),
        TipPivotGridModule,
        LocationFindFormModule,
        LoginIdFindFormModule,
        FormsModule,
		TipTrimSpaceModule,
        DxCheckBoxModule,
        MassReassCommForNcCaModule,
        CopyMultiNcFormModule,
        TipConditionFormatModule,
        UIRouterModule.forChild({
          states: [
            ncListState
          ]
        }),
    ],
    declarations: [
        NcListComponent
    ],
    exports: [
        NcListComponent
    ]
})
export class NcListModule {}