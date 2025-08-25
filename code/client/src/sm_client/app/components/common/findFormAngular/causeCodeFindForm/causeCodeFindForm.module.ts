import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { CauseCodeFindFormComponent } from "./causeCodeFindForm.component";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        FindFormModule,
        CommonModule,
        FindFormButtonRowModule,
        GridModule,
        CauseCodeFindFormComponent  // Import standalone component
    ],
    declarations: [
        // CauseCodeFindFormComponent removed - standalone components cannot be declared
    ],
    exports: [
        CauseCodeFindFormComponent
    ],
})
export class CauseCodeFindFormModule {}