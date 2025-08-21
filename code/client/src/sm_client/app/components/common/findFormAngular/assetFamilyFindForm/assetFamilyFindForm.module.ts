import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { FindFormModule } from "../genericFindForm/findForm.module";
import { FindFormButtonRowModule } from "../genericFindForm/findFormButtonRow/findFormButtonRow.module";
import { AssetFamilyFindFormComponent } from "./assetFamilyFindForm.component";
import { FindFormGridModule } from '../genericFindForm/findFormGrid/findFormGrid.module';

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        FindFormModule,
        CommonModule,
        FindFormButtonRowModule,
        FindFormGridModule
    ],
    declarations: [
        AssetFamilyFindFormComponent
    ],
    exports: [
        AssetFamilyFindFormComponent
    ],
})
export class AssetFamilyFindFormModule { }