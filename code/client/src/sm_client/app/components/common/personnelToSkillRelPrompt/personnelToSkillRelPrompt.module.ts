import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { PersonnelToSkillRelPromptComponent  } from './personnelToSkillRelPrompt.component';

@NgModule({
    imports: [
        GridModule,
        FormsModule,
        PersonnelToSkillRelPromptComponent
    ],
    exports: [PersonnelToSkillRelPromptComponent],
})
class PersonnelToSkillRelPromptModule{};
export { PersonnelToSkillRelPromptModule };