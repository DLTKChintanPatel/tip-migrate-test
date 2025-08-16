import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { AssetNumberFindFormModule } from "../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { QueryBuilderModule } from "../../tipBasicComponents/query-builder/query-builder.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { DragDropModule } from '@angular/cdk/drag-drop';
import { TcMassDataEntry } from "./tcMassDataEntry.component";
import { TcMassDataEntryState } from "./tcMassDataEntry.state";




@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    CommonModule,
    GridModule,
    TipUiSortableModule,
    DragDropModule,
    TipQaUiModule,
    UIRouterModule.forChild({
        states: [
            TcMassDataEntryState 
        ]
      }),
  ],
  declarations: [ TcMassDataEntry ],
  
})
export class TcMassDataEntryModule { }

