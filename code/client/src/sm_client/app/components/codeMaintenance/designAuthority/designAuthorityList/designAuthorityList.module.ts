import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { designAuthorityListState } from './designAuthorityList.state';
import { DesignAuthorityList } from './designAuthorityList.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
 
@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        designAuthorityListState
      ]
    }),
  ],
  declarations: [DesignAuthorityList]
})
class DesignAuthorityListModule { }
 
export { DesignAuthorityListModule };