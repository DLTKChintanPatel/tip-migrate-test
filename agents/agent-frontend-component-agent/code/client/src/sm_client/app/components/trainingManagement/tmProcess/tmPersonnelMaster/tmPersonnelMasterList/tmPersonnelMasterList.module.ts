import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { TipPivotGridModule } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module';
import { TmPersonnelMasterListComponent } from './tmPersonnelMasterList.component';
import { tmPersonnelMasterListState } from './tmPersonnelMasterList.state';
import { QueryBuilderModule } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.module';

@NgModule({
  imports: [
    GridModule,
    TipPivotGridModule,
    QueryBuilderModule,
    UIRouterModule.forChild({
      states: [
        tmPersonnelMasterListState
      ]
    }),
  ],
  declarations: [TmPersonnelMasterListComponent]
})
class TmPersonnelMasterListModule { }

export { TmPersonnelMasterListModule };
