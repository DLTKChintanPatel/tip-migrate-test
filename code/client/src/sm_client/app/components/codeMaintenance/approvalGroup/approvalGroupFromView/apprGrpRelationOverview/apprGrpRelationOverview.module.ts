import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { apprGrpRelationOverviewState } from "./apprGrpRelationOverview.state";
import { ApprGrpRelationOverviewComponent } from "./apprGrpRelationOverview.component";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    UIRouterModule.forChild({
      states: [
        apprGrpRelationOverviewState
      ]
    }),
  ],
  declarations: [ApprGrpRelationOverviewComponent],
  entryComponents: []
})
class ApprGrpRelationOverviewModule { }

export { ApprGrpRelationOverviewModule };
