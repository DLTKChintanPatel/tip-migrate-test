import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { MaintenanceDetailsComponent } from "./maintenanceDetails.component";

@NgModule({
    imports: [
        FormsModule,
        GridModule
    ],
    declarations: [
        MaintenanceDetailsComponent
    ],
    exports: [
        MaintenanceDetailsComponent
    ]
})
class MaintenanceDetailsModule { }

export { MaintenanceDetailsModule };