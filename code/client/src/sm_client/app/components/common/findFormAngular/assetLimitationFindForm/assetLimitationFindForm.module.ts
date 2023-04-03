import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { AssetLimitationFindFormComponent } from "./assetLimitationFindForm.component";
import { FindFormGridModule } from "../genericFindForm/findFormGrid/findFormGrid.module";

@NgModule({
    imports: [
        FormsModule,
        FindFormModule,
        BrowserModule,
        FindFormButtonRowModule,
        FindFormGridModule
    ],
    declarations: [
        AssetLimitationFindFormComponent
    ],
    exports: [
        AssetLimitationFindFormComponent
    ]
})
class AssetLimitationFindFormModule { }

export { AssetLimitationFindFormModule };