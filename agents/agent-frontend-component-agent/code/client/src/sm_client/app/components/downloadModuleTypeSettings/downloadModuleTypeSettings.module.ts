import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { DownloadModuleTypeSettingsComponent } from "./downloadModuleTypeSettings.component";
import { FormsModule } from "@angular/forms";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipDownloadFileModule
    ],
    declarations: [
        DownloadModuleTypeSettingsComponent
    ],
    exports: [
        DownloadModuleTypeSettingsComponent
    ]
})

export class DownloadModuleTypeSettingsModule { };