import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { TipSkillLevelOverrideComponent } from "./tipSkillLevelOverride.component";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        TipAttachmentBarModule
    ],
    declarations: [TipSkillLevelOverrideComponent],
    exports: [
        TipSkillLevelOverrideComponent
    ]
})
class TipSkillLevelOverrideModule { }

export { TipSkillLevelOverrideModule };