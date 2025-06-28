import { NgModule } from "@angular/core";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipSfeMultiOpClockComponent } from "./tipSfeMultiOpClock.component";
import { CommonModule } from "@angular/common";

@NgModule({
    imports: [
        GridModule,
        CommonModule,
    ],
    declarations: [ TipSfeMultiOpClockComponent ],
    exports: [ TipSfeMultiOpClockComponent ],
})
class TipSfeMultiOpClockModule {};
export { TipSfeMultiOpClockModule };