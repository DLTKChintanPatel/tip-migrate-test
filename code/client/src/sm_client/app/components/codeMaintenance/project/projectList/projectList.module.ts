import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// import { projectListState } from ...;
import { ProjectList } from './projectList.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ProjectList]
})
class ProjectListModule { }

export { ProjectListModule };
