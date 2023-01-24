import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from "devextreme-angular";
import { SkillLevelFindFormModule } from "../../../common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module";
import { ToolTypeFindFormModule } from "../../../common/findFormAngular/toolTypeFindForm/toolTypeFindForm.module";
import { SampleMethodToSampleSizeQuery } from "./sampleMethodToSampleSizeQuery.component";
import { sampleMethodToSampleSizeQueryState } from "./sampleMethodToSampleSizeQuery.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        SkillLevelFindFormModule,
        ToolTypeFindFormModule,
        UIRouterModule.forChild({
            states: [
                sampleMethodToSampleSizeQueryState
            ]
        }),
    ],
    declarations: [SampleMethodToSampleSizeQuery]
})

class SampleMethodToSampleSizeQueryModule {  }

export { SampleMethodToSampleSizeQueryModule };