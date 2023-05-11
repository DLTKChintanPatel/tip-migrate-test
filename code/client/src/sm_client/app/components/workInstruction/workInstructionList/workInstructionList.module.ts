import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { WorkInstructionListComponent } from "./workInstructionList.component";
import { WorkInstructionListState } from "./workInstructionList.state"
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        GridModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                WorkInstructionListState
              ]
        })

    ],
    declarations: [
        WorkInstructionListComponent
    ],
    entryComponents: []
})
class WorkInstructionListModule {};

export { WorkInstructionListModule };