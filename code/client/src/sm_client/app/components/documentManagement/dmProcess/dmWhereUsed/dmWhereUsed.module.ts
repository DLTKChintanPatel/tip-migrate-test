import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { dmWhereUsedState } from "./dmWhereUsed.state";
import { DmWhereUsedComponent } from "./dmWhereUsed.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    UIRouterModule.forChild({
      states: [dmWhereUsedState]
    }),
  ],
  declarations: [DmWhereUsedComponent],
})
export class DmWhereUsedModule {}