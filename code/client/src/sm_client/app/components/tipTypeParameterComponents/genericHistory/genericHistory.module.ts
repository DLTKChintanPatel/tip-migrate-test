import { NgModule  } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { BrowserModule } from "@angular/platform-browser";
import { GenericHistory }  from './genericHistory.component';
import { DxHtmlEditorModule } from 'devextreme-angular';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { TipInfoDrilldownModule } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        BrowserModule,
        DxHtmlEditorModule,
        GridModule,
        TipAttachmentBarModule,
        TipInfoDrilldownModule,
        GenericHistory
    ],
    exports: [
        GenericHistory
    ]
})
class GenericHistoryModule { }

export { GenericHistoryModule };
