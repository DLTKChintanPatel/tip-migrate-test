import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { AssetNumberFindFormModule } from "../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TcMassDataEntry } from "./tcMassDataEntry.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { TcMassDataEntryState } from ...;




@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    CommonModule,
    GridModule,
    TipUiSortableModule,
    TipQaUiModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [ TcMassDataEntry ],
  
})
export class TcMassDataEntryModule { }

