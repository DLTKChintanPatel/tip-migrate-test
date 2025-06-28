import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { projectListState } from './projectList.state';
import { ProjectList } from './projectList.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        projectListState
      ]
    }),
  ],
  declarations: [ProjectList]
})
class ProjectListModule { }

export { ProjectListModule };
