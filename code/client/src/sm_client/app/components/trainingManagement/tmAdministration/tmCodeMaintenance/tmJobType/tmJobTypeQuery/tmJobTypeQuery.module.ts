import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { tmJobTypeQueryState } from './tmJobTypeQuery.state';
import { TmJobTypeQuery } from './tmJobTypeQuery.component';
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
        tmJobTypeQueryState
      ]
    }),
  ],
  declarations: [TmJobTypeQuery]
})
class TmJobTypeQueryModule { }

export { TmJobTypeQueryModule };
