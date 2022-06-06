import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { mdCategoryCodeQueryState } from './mdCategoryCodeQuery.state';
import { MDCategoryCodeQuery } from './mdCategoryCodeQuery.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";

@NgModule({
  imports: [
    FormsModule,
    DxCheckBoxModule,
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
