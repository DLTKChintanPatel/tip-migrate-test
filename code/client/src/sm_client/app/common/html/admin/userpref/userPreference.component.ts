import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DownloadModuleTypeSettingsComponent } from 'src/sm_client/app/components/downloadModuleTypeSettings/downloadModuleTypeSettings.component';

@Component({
    selector: 'user-preference',
    templateUrl: './userPreference.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DownloadModuleTypeSettingsComponent
    ]
})

export class UserPreferenceComponent {
    @Input() scope: any;

    constructor() {}
}// Missing CommonModule export
