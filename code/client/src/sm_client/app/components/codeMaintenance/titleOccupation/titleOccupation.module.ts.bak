import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { TitleOccupationQueryModule } from './titleOccupationQuery/titleOccupationQuery.module';
import { TitleOccupationListModule } from './titleOccupationList/titleOccupationList.module';
import { TitleOccupationDetailsModule } from './titleOccupationDetails/titleOccupationDetails.module';
import { TitleOccupation }  from './titleOccupation.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        TitleOccupationQueryModule,
        TitleOccupationListModule,
        TitleOccupationDetailsModule,
        TitleOccupation
    ],
})
class TitleOccupationModule { }

export { TitleOccupationModule };
