import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { DxCheckBoxModule } from "devextreme-angular";
import { TemperatureControlledInventoryModuleComponent  } from './temperatureControlledInventoryModule.component';

@NgModule({
    imports: [
        CommonModule,
        BrowserModule,
        FormsModule,
        DxCheckBoxModule],
    declarations: [
        TemperatureControlledInventoryModuleComponent
    ],
    exports: [
        TemperatureControlledInventoryModuleComponent
    ],
})

@NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class TemperatureControlledInventoryModuleModule { }
export {TemperatureControlledInventoryModuleModule }