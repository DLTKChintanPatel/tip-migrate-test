import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { RiMaintenanceSerialNumber } from "./riMaintenanceSerialNumber.component";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
    GridModule,
    ],
    declarations: [RiMaintenanceSerialNumber],
    exports: [RiMaintenanceSerialNumber]
})
class RiMaintenanceSerialNumberModule { }

export { RiMaintenanceSerialNumberModule };
