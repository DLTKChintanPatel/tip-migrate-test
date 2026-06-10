import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// //
import { RouterModule } from "@angular/router";
// MIGRATION: TipQaUiModule removed - using TipQaUiSignalComponent instead
// import { TipQaUiModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipQaUiSignalComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component";
import { TipUiSortableModule } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        CommonModule,
        GridModule,
        TipUiSortableModule,
        TipQaUiSignalComponent,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
  }
]),
    ],
})
export class TcmassdataentryModule {}