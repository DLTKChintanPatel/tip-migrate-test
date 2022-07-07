import { NgModule } from "@angular/core";

import { BrowserModule } from '@angular/platform-browser';
import { ConsumableItemModule } from './consumableItem/consumableItem.module';


@NgModule({
  imports: [
    BrowserModule,
    ConsumableItemModule,
  ],
  entryComponents: []
})
class ConsumableInventoryModule { }

export { ConsumableInventoryModule };