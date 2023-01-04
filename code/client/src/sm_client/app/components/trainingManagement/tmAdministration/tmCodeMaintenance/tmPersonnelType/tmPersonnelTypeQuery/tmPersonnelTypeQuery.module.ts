import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { TmPersonnelTypeQueryState } from './tmPersonnelTypeQuery.state';
import { TmPersonnelTypeQuery } from './tmPersonnelTypeQuery.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common'; 
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";

@NgModule({
  imports: [
    FormsModule,
    DxCheckBoxModule,
    CommonModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        TmPersonnelTypeQueryState
      ]
    }),
  ],
  declarations: [TmPersonnelTypeQuery]
})

class TmPersonnelTypeQueryModule { }

export { TmPersonnelTypeQueryModule };