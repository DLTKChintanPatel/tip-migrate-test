import { NgModule } from "@angular/core";

import { DxDataGridModule } from "devextreme-angular";
import { GridComponent } from "./grid.component";

@NgModule({
    imports: [
        DxDataGridModule,
    ],
    declarations: [GridComponent],
    exports: [
        GridComponent
    ]
})
class GridModule { }

export { GridModule };