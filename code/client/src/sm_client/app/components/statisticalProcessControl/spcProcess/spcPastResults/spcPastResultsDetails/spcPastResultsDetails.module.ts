// LINT_TAG 595E7D36CC83A32F0DB955AC5D2DF5BA98223B5B66AC1E46767B50DC4320005F
import { BrowserModule } from '@angular/platform-browser';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { FindFormModule } from "src/sm_client/app/components/common/findFormAngular/genericFindForm/findForm.module";
import { DxChartModule } from "devextreme-angular";
import { SpcPastResultsDetailsComponent  } from './spcPastResultsDetails.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        FindFormModule,
        BrowserModule,
        DxChartModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        SpcPastResultsDetailsComponent
    ],
})

class SpcPastResultsDetailsModule { }

export { SpcPastResultsDetailsModule };

