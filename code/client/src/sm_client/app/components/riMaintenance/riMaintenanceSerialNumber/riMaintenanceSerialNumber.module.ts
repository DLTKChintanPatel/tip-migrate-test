import { NgModule  } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { RiMaintenanceSerialNumber } from './riMaintenanceSerialNumber.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        GridModule,
        RiMaintenanceSerialNumber
    ],
    exports: [RiMaintenanceSerialNumber],
})
class RiMaintenanceSerialNumberModule { }

export { RiMaintenanceSerialNumberModule };
