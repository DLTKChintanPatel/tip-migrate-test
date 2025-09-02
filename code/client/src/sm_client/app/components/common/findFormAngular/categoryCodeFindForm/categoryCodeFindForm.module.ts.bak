import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { CategoryCodeFindFormComponent } from "./categoryCodeFindForm.component";
import { DxCheckBoxModule } from 'devextreme-angular';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        FindFormModule,
        CommonModule,
        DxCheckBoxModule,
        FindFormButtonRowModule,
        GridModule,
        CategoryCodeFindFormComponent  // Import standalone component
    ],
    declarations: [
        // CategoryCodeFindFormComponent removed - standalone components cannot be declared
    ],
    exports: [
        CategoryCodeFindFormComponent
    ],
})
export class CategoryCodeFindFormModule {}