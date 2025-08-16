import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { DxCheckBoxModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { AccessControlModuleComponent } from "./accessControlModule.component";
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        DxCheckBoxModule
    ],
    declarations: [
        AccessControlModuleComponent
    ],
    exports: [
        AccessControlModuleComponent
    ]
})

class AccessControlModule { }
export {AccessControlModule }