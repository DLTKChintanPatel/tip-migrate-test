import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { tmPersonnelMasterState } from "./tmPersonnelMaster.state";
import { PersonnelMasterModule } from "./personnelMaster/personnelMaster.module";
import { TmBusinessUnitModule } from "./tmBusinessUnit/tmbusinessunit.module";
import { TmPersonnelMasterListModule } from "./tmPersonnelMasterList/tmPersonnelMasterList.module";
import { TmPersonnelMasterComponent } from "./tmPersonnelMaster.component";
import { PersonnelToSkillRelPromptModule } from "../../../common/personnelToSkillRelPromptAngular/personnelToSkillRelPrompt.module";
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