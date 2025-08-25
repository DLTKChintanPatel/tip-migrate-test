// LINT_TAG 3F60044D2B1CFF29F3009B7BCE45E900FA9B66E4649DF05B5B286C16790F4417
'use strict';
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';import { LocalizationService } from 'src/sm_client/app/common/localizationService/localizationService';

@Component({
    selector: 'tip-language-options',
    templateUrl: './languageOptions.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],  })
export class LanguageOptionsComponent {
    @Input() elementId: string;
    @Input() localizationService: LocalizationService;
    @Input() isVisible: boolean;
    @Input() lang: any;
    @Input() className: string;
    name: string;

    constructor() {
        this.name = 'languageOptions';
    }
}
