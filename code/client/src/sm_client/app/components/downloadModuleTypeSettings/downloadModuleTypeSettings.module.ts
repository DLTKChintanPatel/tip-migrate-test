import { NgModule  } from "@angular/core";
import { CommonModule } from "@angular/common";
import { DownloadModuleTypeSettingsComponent } from "./downloadModuleTypeSettings.component";
import { FormsModule } from "@angular/forms";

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
export class DownloadModuleTypeSettingsModule {}import { TipDownloadFileModule } from "./downloadModuleTypeSettings.component";
