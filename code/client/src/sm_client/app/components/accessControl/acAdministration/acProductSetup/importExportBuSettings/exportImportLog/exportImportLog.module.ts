import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { ExportImportLogComponent } from "./exportImportLog.component";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ExportImportLogComponent],
    exports: [ExportImportLogComponent]
})

export class ExportImportLogModule {  }