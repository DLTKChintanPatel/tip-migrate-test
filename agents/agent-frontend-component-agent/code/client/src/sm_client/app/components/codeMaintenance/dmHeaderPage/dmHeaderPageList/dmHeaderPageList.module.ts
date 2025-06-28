import { NgModule } from "@angular/core";
import {FormsModule} from "@angular/forms";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { DmHeaderPageListState } from './dmHeaderPageList.state';
import { DmHeaderPageList } from './dmHeaderPageList.component';
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    GridModule,
    UIRouterModule.forChild({
      states: [
        DmHeaderPageListState
      ]
    }),
  ],
  declarations: [DmHeaderPageList]
})
class DmHeaderPageListModule { }

export { DmHeaderPageListModule };