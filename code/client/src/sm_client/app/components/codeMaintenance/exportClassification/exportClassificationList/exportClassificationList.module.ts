import { NgModule } from "@angular/core";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
// MIGRATION: State import disabled
// import {exportClassificationListState} from [state file];
import {ExportClassificationList} from './exportClassificationList.component';

@NgModule({
    imports: [
        GridModule,
        // MIGRATION: Angular Router will be configured separately
    ],
    declarations: [ExportClassificationList],})
class ExportClassificationListModule { }

export { ExportClassificationListModule };