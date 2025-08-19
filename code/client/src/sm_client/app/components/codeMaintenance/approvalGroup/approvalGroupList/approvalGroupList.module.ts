import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { ApprovalGroupListComponent } from "./approvalGroupList.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { approvalGroupListState } from ...;
import { DownloadModuleTypeSettingsModule } from "../../../downloadModuleTypeSettings/downloadModuleTypeSettings.module";



@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        GridModule,
        DownloadModuleTypeSettingsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ ApprovalGroupListComponent ],
    
})
class ApprovalGroupListModule {};

export { ApprovalGroupListModule };