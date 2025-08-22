import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { SfeTestInspectNcCreateComponent } from "./sfeTestInspectNcCreate.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        BrowserModule,
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        SfeTestInspectNcCreateComponent
    ],
})
export class SfeTestInspectNcCreateModule {}

