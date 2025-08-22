// // // LINT_TAG 77D7F45513638F9DE99691799C97D7CDF9D4B57C1BE8BC47601B572E386D7B2E
import { BrowserModule } from '@angular/platform-browser';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { SpcPastResultsDetailsStandaloneComponent } from "./spcPastResultsDetailsStandalone.component";
import { DxChartModule } from "devextreme-angular";
import { SpcPastResultsDetailsModule } from './spcPastResultsDetails.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        DxChartModule,
        SpcPastResultsDetailsModule,
        BrowserModule,
        SpcPastResultsDetailsStandaloneComponent
    ],
    exports: [
        SpcPastResultsDetailsStandaloneComponent
    ],
})

class SpcPastResultsStandaloneModule { }

export { SpcPastResultsStandaloneModule };

