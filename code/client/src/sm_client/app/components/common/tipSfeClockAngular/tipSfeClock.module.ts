import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { TipSfeClockComponent } from "./tipSfeClock.component";
import { TipTwoPaneFormModule } from '../tipTwoPaneForm/tipTwoPaneForm.module';
import { NonconformanceFindFormModule } from '../findFormAngular/nonconformanceFindForm/nonconformanceFindForm.module';
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipSfeIncompleteOperationModule } from "../tipSfeIncompleteOperation/tipSfeIncompleteOperation.module";

@NgModule({
    imports: [
        CommonModule,
        BrowserModule,
        FormsModule,
        TipTwoPaneFormModule,
        NonconformanceFindFormModule,
        GridModule,
        TipSfeIncompleteOperationModule
    ],
    declarations: [TipSfeClockComponent],
    exports: [
        TipSfeClockComponent
    ]
})
class TipSfeClockModule { }

export { TipSfeClockModule };
