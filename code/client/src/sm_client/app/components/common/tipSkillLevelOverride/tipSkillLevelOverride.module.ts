import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { TipSkillLevelOverrideComponent } from "./tipSkillLevelOverride.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';

@NgModule({
    imports: [
        CommonModule,
        BrowserModule,
        FormsModule,
        GridModule,
        TipAttachmentBarModule,
        TipSkillLevelOverrideComponent
    ],
    exports: [
        TipSkillLevelOverrideComponent
    ],
})
class TipSkillLevelOverrideModule { }

export { TipSkillLevelOverrideModule };