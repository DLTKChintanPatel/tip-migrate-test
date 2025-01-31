import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { CategoryCodeFindFormComponent } from "./categoryCodeFindForm.component";
import { DxCheckBoxModule } from 'devextreme-angular';
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        FindFormModule,
        BrowserModule,
        DxCheckBoxModule,
        FindFormButtonRowModule,
        FindFormGridModule
    ],
    declarations: [
        CategoryCodeFindFormComponent
    ],
    exports: [
        CategoryCodeFindFormComponent
    ]
})
class CategoryCodeFindFormModule { }

export { CategoryCodeFindFormModule };