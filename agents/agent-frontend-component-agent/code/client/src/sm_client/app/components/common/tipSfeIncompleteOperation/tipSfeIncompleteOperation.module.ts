import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { TipSfeIncompleteOperationComponent } from "./tipSfeIncompleteOperation.component";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        CommonModule,
        BrowserModule,
        FormsModule,
        GridModule,
    ],
    declarations: [TipSfeIncompleteOperationComponent],
    exports: [
        TipSfeIncompleteOperationComponent
    ]
})
class TipSfeIncompleteOperationModule { }

export { TipSfeIncompleteOperationModule };
