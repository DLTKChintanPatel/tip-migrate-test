import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { correctiveActionCodeListState } from ...;
import { CorrectiveActionCodeList } from './correctiveActionCodeList.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
 
@NgModule({
  imports: [
    GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [CorrectiveActionCodeList]
})
class CorrectiveActionCodeListModule { }
 
export { CorrectiveActionCodeListModule };