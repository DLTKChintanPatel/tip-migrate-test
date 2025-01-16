import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { mdCategoryCodeQueryState } from './mdCategoryCodeQuery.state';
import { MDCategoryCodeQuery } from './mdCategoryCodeQuery.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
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
        mdCategoryCodeQueryState
      ]
    }),
  ],
  declarations: [MDCategoryCodeQuery]
})
class MDCategoryCodeQueryModule { }

export { MDCategoryCodeQueryModule };
