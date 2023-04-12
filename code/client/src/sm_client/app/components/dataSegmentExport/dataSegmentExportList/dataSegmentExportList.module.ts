import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { dataSegmentExportListState } from "./dataSegmentExportList.state";
import { DataSegmentExportListComponent } from "./dataSegmentExportList.component";
import { CommonModule } from "@angular/common";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        QueryBuilderModule,
        UIRouterModule.forChild({
            states: [
                dataSegmentExportListState
            ]
        }),
    ],
    declarations: [DataSegmentExportListComponent],
    entryComponents: []
})
class DataSegmentExportListModule{};
export { DataSegmentExportListModule };