import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { tmPersonnelClassQueryState } from './tmPersonnelClassQuery.state';
import { TmPersonnelClassQuery } from './tmPersonnelClassQuery.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common'; 

@NgModule({
  imports: [
    FormsModule,
    DxCheckBoxModule,
    CommonModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        tmPersonnelClassQueryState
      ]
    }),
  ],
  declarations: [TmPersonnelClassQuery]
})
class TmPersonnelClassQueryModule { }

export { TmPersonnelClassQueryModule };
