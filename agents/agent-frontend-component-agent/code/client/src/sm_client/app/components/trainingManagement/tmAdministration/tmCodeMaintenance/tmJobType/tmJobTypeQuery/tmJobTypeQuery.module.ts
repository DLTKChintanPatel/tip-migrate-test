import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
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
		TipTrimSpaceModule,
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
