import { NgModule } from "@angular/core";
import {FormsModule} from "@angular/forms";
import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { DmHeaderPageListState } from ...;
import { DmHeaderPageList } from './dmHeaderPageList.component';
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [DmHeaderPageList]
})
class DmHeaderPageListModule { }

export { DmHeaderPageListModule };