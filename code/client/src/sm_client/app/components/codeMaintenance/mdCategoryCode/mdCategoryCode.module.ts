import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { MDCategoryCodeQueryModule } from './mdCategoryCodeQuery/mdCategoryCodeQuery.module';
import { MDCategoryCodeListModule } from './mdCategoryCodeList/mdCategoryCodeList.module';
import { MDCategoryCodeFormViewModule } from './mdCategoryCodeFormView/mdCategoryCodeFormView.module';
import { MDCategoryCode }  from './mdCategoryCode.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { mdCategoryCodeState } from ...;
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        MDCategoryCodeQueryModule,MDCategoryCodeListModule,
    MDCategoryCodeFormViewModule
  ],
  declarations: [ MDCategoryCode ],
  
})
class MDCategoryCodeModule { }

export { MDCategoryCodeModule };
