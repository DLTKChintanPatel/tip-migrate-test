import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { downloadModuleTypeSettingsComponent } from "./downloadModuleTypeSettings.component";
import { FormsModule } from "@angular/forms";

@NgModule({
    imports: [
        CommonModule,
        FormsModule
    ],
    declarations: [
        downloadModuleTypeSettingsComponent
    ],
    exports: [
        downloadModuleTypeSettingsComponent
    ]
})

export class DownloadModuleTypeSettingsModule { };