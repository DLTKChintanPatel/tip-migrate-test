import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { ModuleAccessGuard } from '../../guards/module-access.guard';
import { DxHtmlEditorModule } from "devextreme-angular";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { WorkOrderFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TraceableBOMLowerRelModule } from "./traceableBOMLowerRel/traceableBOMLowerRel.module";
import { TraceableBOMQueryModule } from "./traceableBOMQuery/traceableBOMQuery.module";
import { TraceableBOMUpperListModule } from "./tracedableBOMUpperList/traceableBOMUpperList.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        CommonModule,
        PartNumberFindFormModule,
        WorkOrderFindFormModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        TipInfoDrilldownModule,
        TraceableBOMQueryModule,
        TraceableBOMUpperListModule,
        TraceableBOMLowerRelModule,
        TipAttributeDirectivesModule,
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./traceableBOM.component').then(m => m.TraceableBOMLowerRelModule),
    children: []
  }
]),
        TraceableBOMComponent
    ],
})

class TraceableBOMModule {};

export { TraceableBOMModule };