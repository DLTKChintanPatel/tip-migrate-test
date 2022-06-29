import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { TitleOccupationQueryModule } from './titleOccupationQuery/titleOccupationQuery.module';
import { TitleOccupationListModule } from './titleOccupationList/titleOccupationList.module';
import { TitleOccupationDetailsModule } from './titleOccupationDetails/titleOccupationDetails.module';
import { TitleOccupation }  from './titleOccupation.component';
import { titleOccupationState } from './titleOccupation.state';
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        titleOccupationState
      ]
    }),
    TitleOccupationQueryModule,
    TitleOccupationListModule,
    TitleOccupationDetailsModule
  ],
  declarations: [ TitleOccupation ],
  entryComponents: []
})
class TitleOccupationModule { }

export { TitleOccupationModule };
