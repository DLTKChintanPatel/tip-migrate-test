import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ncTypeSetupNcTypeListState } from './ncTypeSetupNcTypeList.state';
import { NcTypeSetupNcTypeList } from './ncTypeSetupNcTypeList.component';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupNcTypeListState
      ]
    }),
  ],
  declarations: [NcTypeSetupNcTypeList]
})
class NcTypeSetupNcTypeListModule { }

export { NcTypeSetupNcTypeListModule };
