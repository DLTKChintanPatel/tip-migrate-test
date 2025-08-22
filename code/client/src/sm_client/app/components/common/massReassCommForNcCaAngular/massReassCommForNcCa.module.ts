import { NgModule  } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { BrowserModule } from "@angular/platform-browser";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { DevExtremeModule, DxCheckBoxModule, DxHtmlEditorModule } from "devextreme-angular";
import { MassReassCommForNcCaComponent } from './massReassCommForNcCa.component';
import { ReassigneeFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        BrowserModule,
        GridModule,
        DevExtremeModule,
        DxCheckBoxModule,
        DxHtmlEditorModule,
        ReassigneeFindFormModule,
        MassReassCommForNcCaComponent
    ],
    exports: [
        MassReassCommForNcCaComponent
    ],
})
class MassReassCommForNcCaModule { }

export { MassReassCommForNcCaModule };
