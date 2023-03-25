import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { ExportImportLogComponent } from "./exportImportLog.component";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        UIRouterModule.forChild({
            states: []
        }),
    ],
    declarations: [ExportImportLogComponent],
    exports: [ExportImportLogComponent]
})

export class ExportImportLogModule {  }