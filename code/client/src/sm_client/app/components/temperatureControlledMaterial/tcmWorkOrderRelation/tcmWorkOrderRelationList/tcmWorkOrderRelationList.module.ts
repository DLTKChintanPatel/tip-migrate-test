import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TcmWorkOrderRelationListComponent } from "./tcmWorkOrderRelationList.component";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { CommonModule } from "@angular/common";
import { QueryBuilderModule } from "../../../tipBasicComponents/query-builder/query-builder.module";
import { TipDownloadFileModule } from "../../../tipBasicComponents/tip-download-file/tip-download-file.module";

@NgModule({
    imports: [
        CommonModule,
        TipAttachmentBarModule,
        GridModule,
        QueryBuilderModule,
        TipDownloadFileModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
    ],
    declarations: [TcmWorkOrderRelationListComponent],})
class TcmWorkOrderRelationListModule{};
export { TcmWorkOrderRelationListModule };