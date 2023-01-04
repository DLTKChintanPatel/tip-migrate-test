import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {UIRouterModule} from "@uirouter/angular";
import {exportClassificationState} from "./exportClassification.state";
import {ExportClassification} from "./exportClassification.component";
import {ExportClassificationQueryModule} from "./exportClassificationQuery/exportClassificationQuery.module";
import {ExportClassificationListModule} from "./exportClassificationList/exportClassificationList.module";
import {ExportClassificationFormViewModule} from "./exportClassificationFormView/exportClassificationFormView.module";

@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                exportClassificationState
            ]
        }),
        ExportClassificationQueryModule,
        ExportClassificationListModule,
        ExportClassificationFormViewModule
    ],
    declarations: [ExportClassification],
    entryComponents: [],
})

class ExportClassificationModule { }

export { ExportClassificationModule };