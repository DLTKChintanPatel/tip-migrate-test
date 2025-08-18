import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { workCenterListState } from ...;
import { WorkCenterList } from './workCenterList.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
 
@NgModule({
  imports: [
    GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [WorkCenterList]
})
class WorkCenterListModule { }
 
export { WorkCenterListModule };