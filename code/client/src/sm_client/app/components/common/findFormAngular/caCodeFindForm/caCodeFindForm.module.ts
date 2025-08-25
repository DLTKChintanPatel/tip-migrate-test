import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { DxCheckBoxModule } from 'devextreme-angular';
import { CaCodeFindFormComponent } from "./caCodeFindForm.component";
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        FindFormModule,
        BrowserModule,
        DxCheckBoxModule,
        FindFormButtonRowModule,
        GridModule,
        CaCodeFindFormComponent  // Import standalone component
    ],
    declarations: [
        // CaCodeFindFormComponent removed - standalone components cannot be declared
    ],
    exports: [
        CaCodeFindFormComponent
    ],
})
export class CaCodeFindFormModule { }