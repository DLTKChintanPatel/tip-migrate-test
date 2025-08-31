import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { DxCheckBoxModule } from "devextreme-angular";
import { TemperatureControlledInventoryModuleComponent  } from './temperatureControlledInventoryModule.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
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