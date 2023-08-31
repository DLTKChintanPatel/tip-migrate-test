import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";

import { passOrFailCodeRelationState } from "./passOrFailCodeRelation.state";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { PassOrFailCodeRelationComponent } from "./passOrFailCodeRelation.component";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    DevExtremeModule,
    UIRouterModule.forChild({
      states: [
        passOrFailCodeRelationState
      ]
    }),
  ],
  declarations: [PassOrFailCodeRelationComponent],
  entryComponents: []
})
class PassOrFailCodeRelationModule { }

export { PassOrFailCodeRelationModule };
