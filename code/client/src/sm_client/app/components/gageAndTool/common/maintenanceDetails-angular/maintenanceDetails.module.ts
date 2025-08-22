import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { MaintenanceDetailsComponent  } from './maintenanceDetails.component';

@NgModule({
    imports: [
        FormsModule,
        BrowserModule,
        GridModule,
        MaintenanceDetailsComponent
    ],
    exports: [
        MaintenanceDetailsComponent
    ],
})
class MaintenanceDetailsModule { }

export { MaintenanceDetailsModule };