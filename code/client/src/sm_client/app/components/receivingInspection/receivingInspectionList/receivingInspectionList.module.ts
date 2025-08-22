import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { BrowserModule } from '@angular/platform-browser';
// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ReceivingInspectionList } from "./receivingInspectionList.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { QueryBuilderModule } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { TipPivotGridModule } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        BrowserModule,
        FormsModule,
        TipTrimSpaceModule,
        // MIGRATION: Angular Router will be configured separately,
        GridModule,
        ReassigneeFindFormModule,
        QueryBuilderModule,
        DxCheckBoxModule,
        TipPivotGridModule,
        TipAttributeDirectivesModule,
        ReceivingInspectionList
    ],
})
class ReceivingInspectionListModule { }

export { ReceivingInspectionListModule };
