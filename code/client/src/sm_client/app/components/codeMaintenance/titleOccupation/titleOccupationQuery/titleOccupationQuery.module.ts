import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { titleOccupationQueryState } from './titleOccupationQuery.state';
import { TitleOccupationQuery } from './titleOccupationQuery.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DxCheckBoxModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        titleOccupationQueryState
      ]
    }),
  ],
  declarations: [TitleOccupationQuery],
})
class TitleOccupationQueryModule { }

export { TitleOccupationQueryModule };
