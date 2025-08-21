import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { InspectionSkillLevelFindFormComponent } from "./inspectionSkillLevelFindForm.component";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        GridModule
    ],
    declarations: [
        InspectionSkillLevelFindFormComponent
    ],
    exports: [
        InspectionSkillLevelFindFormComponent
    ],
})
class InspectionSkillLevelFindFormModule { }

export { InspectionSkillLevelFindFormModule };