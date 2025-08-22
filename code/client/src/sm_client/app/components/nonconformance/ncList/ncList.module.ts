import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { DxCheckBoxModule } from "devextreme-angular";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { QueryBuilderModule } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.module";
import { TipPivotGridModule } from "src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";
import { NcListComponent } from "./ncList.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { MassReassCommForNcCaModule } from "src/sm_client/app/components/common/massReassCommForNcCaAngular/massReassCommForNcCa.module";
import { CopyMultiNcFormModule } from "src/sm_client/app/components/common/copyMultiNcForm/copyMultiNcForm.module";
import { TipConditionFormatModule } from 'src/sm_client/app/components/tipBasicComponents/tip-condition-format/tip-condition-format.module';

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        QueryBuilderModule,
        TipPivotGridModule,
        LocationFindFormModule,
        LoginIdFindFormModule,
        FormsModule,
        TipTrimSpaceModule,
        DxCheckBoxModule,
        MassReassCommForNcCaModule,
        CopyMultiNcFormModule,
        TipConditionFormatModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        NcListComponent
    ],
    exports: [
        NcListComponent
    ],
})
export class NcListModule {}