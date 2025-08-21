import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { SfeTestInspectComponent } from "./sfeTestInspect.component";
import { SfeTestInspectCreateModule } from "./sfeTestInspectCreate/sfeTestInspectCreate.module";
import { SfeTestInspectListModule } from "./sfeTestInspectList/sfeTestInspectList.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
// import { SfeTestInspectNcCreateModule } from './sfeTestInspect.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        BrowserModule,
        SfeTestInspectCreateModule,
        SfeTestInspectListModule,
        // SfeTestInspectNcCreateModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [SfeTestInspectComponent],
})
export class SfeTestInspectModule {}

