import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipSkillValidationComponent } from "./tipSkillValidation.component";
import { TipInfoDrilldownModule } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module';

@NgModule({
    imports: [
        CommonModule,
        BrowserModule,
        FormsModule,
        TipTrimSpaceModule,
        GridModule,
        TipAttachmentBarModule,
        TipInfoDrilldownModule,
        TipSkillValidationComponent
    ],
    exports: [
        TipSkillValidationComponent
    ],
})
class TipSkillValidationModule { }

export { TipSkillValidationModule };