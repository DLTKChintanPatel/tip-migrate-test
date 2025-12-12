'use strict';
import { Component, Input, input } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LocalizationService } from 'src/sm_client/app/common/localizationService/localizationService';

@Component({
    selector: 'tip-language-options',
    templateUrl: './languageOptions.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ]
})
export class LanguageOptionsComponent {
    @Input() elementId: string;
    @Input() localizationService: LocalizationService;
    @Input() isVisible: boolean;
    lang = input<any>();
    @Input() className: string;
    name: string;

    constructor() {
        this.name = 'languageOptions';
    }
}
