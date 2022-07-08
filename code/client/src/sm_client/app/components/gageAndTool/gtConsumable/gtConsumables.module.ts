import { NgModule } from "@angular/core";

import { BrowserModule } from '@angular/platform-browser';
import { ConsumableItemModule } from './consumableItem/consumableItem.module';
import { ConsumableInventoryModule } from "./consumableInventory/consumableInventory.module";


@NgModule({
  imports: [
    BrowserModule,
    ConsumableItemModule,
    ConsumableInventoryModule,
  ],
  entryComponents: []
})
class GtConsumablesModule { }

export { GtConsumablesModule };