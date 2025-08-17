import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";

import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { DevExtremeModule, DxCheckBoxModule, DxHtmlEditorModule } from "devextreme-angular";
import { MassReassCommForNcCaComponent } from './massReassCommForNcCa.component';
import { ReassigneeFindFormModule } from "../findFormAngular/reassigneeFindForm/reassigneeFindForm.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        GridModule,
        DevExtremeModule,
        DxCheckBoxModule,
        DxHtmlEditorModule,
        ReassigneeFindFormModule
    ],
    declarations: [
        MassReassCommForNcCaComponent
    ],
    exports: [
        MassReassCommForNcCaComponent
    ]
})
class MassReassCommForNcCaModule { }

export { MassReassCommForNcCaModule };
