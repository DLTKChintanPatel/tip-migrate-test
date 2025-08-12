import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { tmPersonnelMasterState } from "./tmPersonnelMaster.state";
import { PersonnelMasterModule } from "./personnelMaster/personnelMaster.module";
import { TmBusinessUnitModule } from "./tmBusinessUnit/tmbusinessunit.module";
import { TmPersonnelMasterListModule } from "./tmPersonnelMasterList/tmPersonnelMasterList.module";
import { TmPersonnelMasterComponent } from "./tmPersonnelMaster.component";
import { PersonnelToSkillRelPromptModule } from "../../../common/personnelToSkillRelPrompt/personnelToSkillRelPrompt.module";
import { DxHtmlEditorModule } from "devextreme-angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipNavigationBarModule } from "../../../tipBasicComponents/tip-nav-bar/tip-nav-bar.module";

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
        TipNavigationBarModule,
        UIRouterModule.forChild({
          states: [
            tmPersonnelMasterState
          ]
        }),
    ],
    declarations: [ TmPersonnelMasterComponent ],
})

class TmPersonnelMasterModule {}

export {TmPersonnelMasterModule};