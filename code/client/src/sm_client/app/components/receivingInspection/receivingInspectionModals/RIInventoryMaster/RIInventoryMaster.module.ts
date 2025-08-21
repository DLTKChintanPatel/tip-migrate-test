import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { RIInventoryMaster } from './RIInventoryMaster.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        RIInventoryMaster
    ],
    exports: [RIInventoryMaster]
})
export class RIInventoryMasterModule {}

