import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { TitleOccupationQueryModule } from './titleOccupationQuery/titleOccupationQuery.module';
import { TitleOccupationListModule } from './titleOccupationList/titleOccupationList.module';
import { TitleOccupationDetailsModule } from './titleOccupationDetails/titleOccupationDetails.module';
import { TitleOccupation }  from './titleOccupation.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { titleOccupationState } from ...;
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    TitleOccupationQueryModule,
    TitleOccupationListModule,
    TitleOccupationDetailsModule
  ],
  declarations: [ TitleOccupation ],
  
})
class TitleOccupationModule { }

export { TitleOccupationModule };
