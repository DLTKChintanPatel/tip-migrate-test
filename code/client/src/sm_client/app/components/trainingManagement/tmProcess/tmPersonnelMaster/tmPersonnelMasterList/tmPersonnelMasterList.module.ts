import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { TipPivotGridModule } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module';
import { TmPersonnelMasterListComponent } from './tmPersonnelMasterList.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { tmPersonnelMasterListState } from ...;
import { QueryBuilderModule } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.module';

@NgModule({
  imports: [
    GridModule,
    TipPivotGridModule,
    QueryBuilderModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [TmPersonnelMasterListComponent]
})
class TmPersonnelMasterListModule { }

export { TmPersonnelMasterListModule };
