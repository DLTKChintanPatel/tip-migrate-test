import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { dataSegmentExportListState } from ...;
import { DataSegmentExportListComponent } from "./dataSegmentExportList.component";
import { CommonModule } from "@angular/common";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        QueryBuilderModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [DataSegmentExportListComponent],
    
})
class DataSegmentExportListModule{};
export { DataSegmentExportListModule };