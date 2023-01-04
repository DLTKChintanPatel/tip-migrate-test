import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { correctiveActionCodeListState } from './correctiveActionCodeList.state';
import { CorrectiveActionCodeList } from './correctiveActionCodeList.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
 
@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        correctiveActionCodeListState
      ]
    }),
  ],
  declarations: [CorrectiveActionCodeList]
})
class CorrectiveActionCodeListModule { }
 
export { CorrectiveActionCodeListModule };