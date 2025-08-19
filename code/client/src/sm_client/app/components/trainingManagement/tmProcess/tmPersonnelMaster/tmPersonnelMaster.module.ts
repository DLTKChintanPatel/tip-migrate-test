import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
// MIGRATION: State files will be converted to Angular Router routes
// import { tmPersonnelMasterState } from ...;
import { PersonnelMasterModule } from "./personnelMaster/personnelMaster.module";
import { TmBusinessUnitModule } from "./tmBusinessUnit/tmbusinessunit.module";
import { TmPersonnelMasterListModule } from "./tmPersonnelMasterList/tmPersonnelMasterList.module";
import { TmPersonnelMasterComponent } from "./tmPersonnelMaster.component";
import { PersonnelToSkillRelPromptModule } from "../../../common/personnelToSkillRelPrompt/personnelToSkillRelPrompt.module";
import { DxHtmlEditorModule } from "devextreme-angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TmPersonnelMasterListModule,
        PersonnelMasterModule,
        TmBusinessUnitModule,
        PersonnelToSkillRelPromptModule,
        GridModule,
        DxHtmlEditorModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ TmPersonnelMasterComponent ],
})

class TmPersonnelMasterModule {}

export {TmPersonnelMasterModule};