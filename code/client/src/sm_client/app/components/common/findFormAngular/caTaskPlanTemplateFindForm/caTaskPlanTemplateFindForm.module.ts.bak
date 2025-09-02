import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { CaTaskPlanTemplateFindFormComponent } from "./caTaskPlanTemplateFindForm.component";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        FindFormModule,
        CommonModule,
        FindFormButtonRowModule,
        GridModule,
        CaTaskPlanTemplateFindFormComponent  // Import standalone component
    ],
    declarations: [
        // CaTaskPlanTemplateFindFormComponent removed - standalone components cannot be declared
    ],
    exports: [
        CaTaskPlanTemplateFindFormComponent
    ],
})
export class CaTaskPlanTemplateFindFormModule { }