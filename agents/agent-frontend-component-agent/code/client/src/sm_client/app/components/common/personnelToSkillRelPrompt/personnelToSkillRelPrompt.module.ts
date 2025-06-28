import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { PersonnelToSkillRelPromptComponent } from "./personnelToSkillRelPrompt.component";

@NgModule({
    imports: [
        GridModule,
        FormsModule,
    ],
    declarations: [PersonnelToSkillRelPromptComponent],
    exports: [PersonnelToSkillRelPromptComponent],
})
class PersonnelToSkillRelPromptModule{};
export { PersonnelToSkillRelPromptModule };