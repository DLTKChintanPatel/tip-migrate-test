import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { tcmWorkOrderRelationListState } from "./tcmWorkOrderRelationList.state";
import { TcmWorkOrderRelationListComponent } from "./tcmWorkOrderRelationList.component";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { CommonModule } from "@angular/common";
import { QueryBuilderModule } from "../../../tipBasicComponents/query-builder/query-builder.module";
import { TipDownloadFileModule } from '../../../tipBasicComponents/tip-download-file/tip-download-file.module';

@NgModule({
    imports: [
        CommonModule,
        TipAttachmentBarModule,
        GridModule,
        QueryBuilderModule,
        TipDownloadFileModule,
        UIRouterModule.forChild({
            states: [
                tcmWorkOrderRelationListState
            ]
        }),
    ],
    declarations: [TcmWorkOrderRelationListComponent],
    entryComponents: []
})
class TcmWorkOrderRelationListModule{};
export { TcmWorkOrderRelationListModule };