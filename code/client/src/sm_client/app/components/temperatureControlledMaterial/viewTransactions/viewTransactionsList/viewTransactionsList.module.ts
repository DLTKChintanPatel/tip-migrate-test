import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { ModuleAccessGuard } from '../../guards/module-access.guard';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { CommonModule } from "@angular/common";
import { QueryBuilderModule } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.module";
import { TipDownloadFileModule } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module';
import { TipConditionFormatModule } from 'src/sm_client/app/components/tipBasicComponents/tip-condition-format/tip-condition-format.module';

@NgModule({
    imports: [
        CommonModule,
        TipAttachmentBarModule,
        GridModule,
        QueryBuilderModule,
        TipDownloadFileModule,
        TipConditionFormatModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./viewTransactionsList.component').then(m => m., )
  }
]),
        ViewTransactionsListComponent
    ],
})
class ViewTransactionsListModule{};
export { ViewTransactionsListModule };