import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { itemMasterUiConfigPartNumberState } from "./itemMasterUiConfigPartNumber.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        itemMasterUiConfigPartNumberState
      ]
    }),
  ],
  entryComponents: []
})
class ItemMasterUiConfigPartNumberModule { }

export { ItemMasterUiConfigPartNumberModule };