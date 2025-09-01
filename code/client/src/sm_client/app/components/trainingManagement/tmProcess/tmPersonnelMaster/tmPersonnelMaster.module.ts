import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TmBusinessUnitModule } from "./tmBusinessUnit/tmbusinessunit.module";
import { TmPersonnelMasterListModule } from "./tmPersonnelMasterList/tmPersonnelMasterList.module";
import { TmPersonnelMasterComponent } from "./tmPersonnelMaster.component";
import { PersonnelToSkillRelPromptModule } from "src/sm_client/app/components/common/personnelToSkillRelPrompt/personnelToSkillRelPrompt.module";
import { DxHtmlEditorModule } from "devextreme-angular";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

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
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./personnelMasterModule').then(m => m.TmBusinessUnitModule)
  }
]),
        TmPersonnelMasterComponent
    ],
})

class TmPersonnelMasterModule {}

export {TmPersonnelMasterModule};