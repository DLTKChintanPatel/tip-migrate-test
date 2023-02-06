import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipSfeMultiOpClockComponent } from "./tipSfeMultiOpClock.component";

@NgModule({
    imports: [
        GridModule,
    ],
    declarations: [ TipSfeMultiOpClockComponent ],
    exports: [ TipSfeMultiOpClockComponent ],
})
class TipSfeMultiOpClockModule {};
export { TipSfeMultiOpClockModule };