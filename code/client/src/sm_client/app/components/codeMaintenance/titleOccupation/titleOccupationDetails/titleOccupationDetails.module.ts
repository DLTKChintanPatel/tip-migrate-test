import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { titleOccupationDetailsState } from './titleOccupationDetails.state';
import { TitleOccupationDetails } from './titleOccupationDetails.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        titleOccupationDetailsState
      ]
    }),
  ],
  declarations: [TitleOccupationDetails]
})
class TitleOccupationDetailsModule { }

export { TitleOccupationDetailsModule };
