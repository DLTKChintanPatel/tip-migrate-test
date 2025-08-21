import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { SnParamsHistList } from './snParamsHistList.component';

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ SnParamsHistList ],})
  @NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class SnParamsHistListModule { }

export { SnParamsHistListModule };