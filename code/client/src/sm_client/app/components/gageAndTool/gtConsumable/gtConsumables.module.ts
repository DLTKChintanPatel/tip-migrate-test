import { NgModule } from "@angular/core";

import { BrowserModule } from '@angular/platform-browser';
import { ConsumableItemModule } from './consumableItem/consumableItem.module';
import { ConsumableInventoryModule } from "./consumableInventory/consumableInventory.module";
import { ViewConsumableTransactionsModule } from "./viewConsumableTransactions/viewConsumableTransactions.module";


@NgModule({
  imports: [
    BrowserModule,
    ConsumableItemModule,
    ConsumableInventoryModule,
    ViewConsumableTransactionsModule,
  ],
  entryComponents: []
})
class GtConsumablesModule { }

export { GtConsumablesModule };