import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { MaintenanceDetailsComponent  } from './maintenanceDetails.component';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        GridModule,
        MaintenanceDetailsComponent
    ],
    exports: [
        MaintenanceDetailsComponent
    ],
})
class MaintenanceDetailsModule { }

export { MaintenanceDetailsModule };