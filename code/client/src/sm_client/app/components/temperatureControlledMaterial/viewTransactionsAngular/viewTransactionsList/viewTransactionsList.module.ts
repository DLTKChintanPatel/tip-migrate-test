import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { viewTransactionsListState } from "./viewTransactionsList.state";
import { ViewTransactionsListComponent } from "./viewTransactionsList.component";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { CommonModule } from "@angular/common";
import { QueryBuilderModule } from "../../../tipBasicComponents/query-builder/query-builder.module";
import { TipDownloadFileModule } from '../../../tipBasicComponents/tip-download-file/tip-download-file.module';
import { TipConditionFormatModule } from '../../../tipBasicComponents/tip-condition-format/tip-condition-format.module';

@NgModule({
    imports: [
        CommonModule,
        TipAttachmentBarModule,
        GridModule,
        QueryBuilderModule,
        TipDownloadFileModule,
        TipConditionFormatModule,
        UIRouterModule.forChild({
            states: [
                viewTransactionsListState
            ]
        }),
    ],
    declarations: [ViewTransactionsListComponent],
    entryComponents: []
})
class ViewTransactionsListModule{};
export { ViewTransactionsListModule };