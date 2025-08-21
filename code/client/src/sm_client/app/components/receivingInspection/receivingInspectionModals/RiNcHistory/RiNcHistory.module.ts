import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { RiNcHistory } from './RiNcHistory.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        RiNcHistory
    ],
    exports: [RiNcHistory]
})
export class RiNcHistoryModule {}

