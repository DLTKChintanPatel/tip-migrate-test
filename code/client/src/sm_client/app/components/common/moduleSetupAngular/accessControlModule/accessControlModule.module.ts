import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { DxCheckBoxModule } from "devextreme-angular";
import { AccessControlModuleComponent  } from './accessControlModule.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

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
    ],
})

export class AccessControlModuleModule {}