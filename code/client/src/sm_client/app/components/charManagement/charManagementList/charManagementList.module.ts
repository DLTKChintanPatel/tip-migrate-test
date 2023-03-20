import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { charManagementListState } from './charManagementList.state';
import { CharManagementList } from './charManagementList.component';
import { GridModule } from "../../tipBasicComponents/grid/grid.module";


@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        charManagementListState
      ]
    }),
  ],
  declarations: [CharManagementList]
})
class CharManagementListModule { }

export { CharManagementListModule };
