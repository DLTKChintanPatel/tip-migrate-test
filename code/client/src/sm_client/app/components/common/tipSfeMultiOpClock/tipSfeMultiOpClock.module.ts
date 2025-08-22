import { NgModule  } from "@angular/core";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipSfeMultiOpClockComponent } from "./tipSfeMultiOpClock.component";
import { CommonModule } from '@angular/common';

@NgModule({
    imports: [
        GridModule,
        CommonModule,
        TipSfeMultiOpClockComponent
    ],
    exports: [TipSfeMultiOpClockComponent],
})
class TipSfeMultiOpClockModule {};
export { TipSfeMultiOpClockModule };