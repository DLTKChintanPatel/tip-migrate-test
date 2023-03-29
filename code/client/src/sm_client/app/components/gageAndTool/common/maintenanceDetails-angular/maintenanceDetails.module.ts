import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../../../common/findFormAngular/findForm/findForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { MaintenanceDetailsComponent } from "./maintenanceDetails.component";

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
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