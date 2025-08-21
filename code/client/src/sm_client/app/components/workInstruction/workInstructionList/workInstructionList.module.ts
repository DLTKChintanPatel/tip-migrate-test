import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { DxCheckBoxModule } from "devextreme-angular";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { WorkInstructionListComponent } from "./workInstructionList.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// import { WorkInstructionListState } from "./workInstructionList.component"; // State not exported from component
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        GridModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
    ],
    declarations: [
        WorkInstructionListComponent
    ],})
class WorkInstructionListModule {};

export { WorkInstructionListModule };