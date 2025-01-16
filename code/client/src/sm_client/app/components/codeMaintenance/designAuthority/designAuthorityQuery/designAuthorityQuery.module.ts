import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { designAuthorityQueryState } from './designAuthorityQuery.state';
import { DesignAuthorityQuery } from './designAuthorityQuery.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
 
@NgModule({
  imports: [
    DxCheckBoxModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        designAuthorityQueryState
      ]
    }),
  ],
  declarations: [DesignAuthorityQuery]
})
class DesignAuthorityQueryModule { }
 
export { DesignAuthorityQueryModule };