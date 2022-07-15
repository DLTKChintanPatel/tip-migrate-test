import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { apqVoidListState } from './apqVoidList.state';
import { ApqVoidList } from './apqVoidList.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        apqVoidListState
      ]
    }),
  ],
  declarations: [ApqVoidList]
})
class ApqVoidListModule { }

export { ApqVoidListModule };
