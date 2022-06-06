import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { MDCategoryCodeQueryModule } from './mdCategoryCodeQuery/mdCategoryCodeQuery.module';
import { MDCategoryCodeListModule } from './mdCategoryCodeList/mdCategoryCodeList.module';
import { MDCategoryCodeFormViewModule } from './mdCategoryCodeFormView/mdCategoryCodeFormView.module';
import { MDCategoryCode }  from './mdCategoryCode.component';
import { mdCategoryCodeState } from './mdCategoryCode.state';
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        mdCategoryCodeState
      ]
    }),
    MDCategoryCodeQueryModule,
    MDCategoryCodeListModule,
    MDCategoryCodeFormViewModule
  ],
  declarations: [ MDCategoryCode ],
  entryComponents: []
})
class MDCategoryCodeModule { }

export { MDCategoryCodeModule };
