import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { DefectCodeFindFormComponent } from "./defectCodeFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        FindFormModule,
        BrowserModule,
        DxCheckBoxModule,
        FindFormButtonRowModule,
        FindFormGridModule,
        TipAttributeDirectivesModule,
    ],
    declarations: [
        DefectCodeFindFormComponent
    ],
    exports: [
        DefectCodeFindFormComponent
    ]
})
class DefectCodeFindFormModule { }

export { DefectCodeFindFormModule };