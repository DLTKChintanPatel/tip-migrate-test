import { NgModule } from "@angular/core";
import {GridModule} from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
// MIGRATION: State import disabled
// import {exportClassificationListState} from [state file];
import {ExportClassificationList} from './exportClassificationList.component';

@NgModule({
    imports: [
        GridModule,
        ExportClassificationList,
    ],
})
class ExportClassificationListModule { }

export { ExportClassificationListModule };