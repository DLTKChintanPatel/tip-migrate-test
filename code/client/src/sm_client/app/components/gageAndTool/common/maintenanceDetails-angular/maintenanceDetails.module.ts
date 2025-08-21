import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { MaintenanceDetailsComponent  } from './maintenanceDetails.component';

@NgModule({
    imports: [
        FormsModule,
        BrowserModule,
        GridModule
    ],
    declarations: [
        MaintenanceDetailsComponent
    ],
    exports: [
        MaintenanceDetailsComponent
    ],})
class MaintenanceDetailsModule { }

export { MaintenanceDetailsModule };