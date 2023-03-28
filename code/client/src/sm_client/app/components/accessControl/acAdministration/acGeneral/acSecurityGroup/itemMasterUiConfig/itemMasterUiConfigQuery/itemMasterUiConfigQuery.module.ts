import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { itemMasterUiConfigQueryState } from "./itemMasterUiConfigQuery.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        itemMasterUiConfigQueryState
      ]
    }),
  ],
  entryComponents: []
})
class ItemMasterUiConfigQueryModule { }

export { ItemMasterUiConfigQueryModule };