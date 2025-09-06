import { NgModule } from "@angular/core";

import { CommonModule } from "@angular/common";
import { ConsumableItemModule } from './consumableItem/consumableItem.module';
import { ConsumableInventoryModule } from "./consumableInventory/consumableInventory.module";
import { ViewConsumableTransactionsModule } from './viewConsumableTransactions/viewConsumableTransactions.module';

@NgModule({
  imports: [
    CommonModule,
    ConsumableItemModule,
    ConsumableInventoryModule,
    ViewConsumableTransactionsModule],
  
})
class GtConsumablesModule { }

export { GtConsumablesModule };