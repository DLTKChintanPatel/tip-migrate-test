import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { ChLetterModule } from "./chLetter/chLetter.module";
import { ChListingModule } from "./chListing/chListing.module";
import { ChParetoModule } from "./chPareto/chPareto.module";
import { ChReports } from "./chReports.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ChToCaRelationModule } from "./chToCaRelation/chToCaRelation.module";
import { ChToNcRelationModule } from './chToNcRelation/chToNcRelation.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        BrowserModule,
        ChLetterModule,
        ChListingModule,
        ChParetoModule,
        ChToCaRelationModule,
        ChToNcRelationModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ChReports
    ],
})
class ChReportsModule { }

export { ChReportsModule };