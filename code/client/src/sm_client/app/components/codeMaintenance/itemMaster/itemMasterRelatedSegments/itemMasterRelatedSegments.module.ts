import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import {FormsModule} from "@angular/forms";
import {ItemMasterRelatedSegments} from "./itemMasterRelatedSegments.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {ItemMasterRelatedSegmentsState} from [state file];
import {GridModule} from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { DxTextBoxModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common';
import { DataSegmentFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module';
@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        DataSegmentFindFormModule, GridModule,
        DxTextBoxModule,
        ItemMasterRelatedSegments
    ],
})
class ItemMasterRelatedSegmentsModule {
}

export {ItemMasterRelatedSegmentsModule};