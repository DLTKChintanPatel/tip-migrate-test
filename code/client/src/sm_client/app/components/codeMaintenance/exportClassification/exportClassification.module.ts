import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
// MIGRATION: State import disabled
// import {exportClassificationState} from [state file];
import {ExportClassification} from "./exportClassification.component";
import {ExportClassificationQueryModule} from "./exportClassificationQuery/exportClassificationQuery.module";
import {ExportClassificationListModule} from "./exportClassificationList/exportClassificationList.module";
import {ExportClassificationFormViewModule} from './exportClassificationFormView/exportClassificationFormView.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        ExportClassificationQueryModule,
        ExportClassificationListModule,
        ExportClassificationFormViewModule
    ],
    declarations: [ExportClassification],
    
})

class ExportClassificationModule { }

export { ExportClassificationModule };