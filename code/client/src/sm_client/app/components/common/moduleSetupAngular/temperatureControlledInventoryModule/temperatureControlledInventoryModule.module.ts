import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { DxCheckBoxModule } from "devextreme-angular";
import { TemperatureControlledInventoryModuleComponent } from "./temperatureControlledInventoryModule.component";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule
    ],
    declarations: [
        TemperatureControlledInventoryModuleComponent
    ],
    exports: [
        TemperatureControlledInventoryModuleComponent
    ]
})

class TemperatureControlledInventoryModule { }
export {TemperatureControlledInventoryModule }