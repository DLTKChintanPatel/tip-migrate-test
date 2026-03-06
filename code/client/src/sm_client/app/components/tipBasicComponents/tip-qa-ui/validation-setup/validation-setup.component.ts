import { Component, Input, input } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipQaUiElement } from '../tip-qa-ui.types';

@Component({
  selector: 'validation-setup',
  templateUrl: './validation-setup.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],})

export class ValidationSetupComponent {
    @Input() element: TipQaUiElement;
    lang = input<any>();
    name: string;

    constructor() {
        this.name = 'validationSetup';
    }

    lockIconClicked() {
        this.element.isLocked = this.element.isValidationIconDisabled ? this.element.isLocked : !this.element.isLocked; 
        this.iconChangeEvent();
    }

    lookUpIconClicked() {
        this.element.validationType = this.element.isValidationIconDisabled ? this.element.validationType : this.element.validationType == 'L' ? 'O' : 'L'; 
        this.iconChangeEvent();
    }

    allowNullIconCLicked() {
        this.element.validationType = this.element.isValidationIconDisabled ? this.element.validationType : this.element.validationType == 'N'?  'O' : 'N'; 
        this.iconChangeEvent();
    }

    requiredIconCLicked() {
        this.element.forceRequired = this.element.isValidationIconDisabled ? this.element.forceRequired : !this.element.forceRequired; 
        this.iconChangeEvent();
    }

    flowOverIconCLicked() {
        this.element.canFlowOver = (this.element.isValidationIconDisabled || this.element.isFlowOverIconDisabled) ? this.element.canFlowOver : !this.element.canFlowOver; 
        this.iconChangeEvent();
    }

    validateIconCLicked() {
        this.element.validationType = this.element.isValidationIconDisabled ? this.element.validationType : this.element.validationType == 'V'? 'O' : 'V'; 
        this.iconChangeEvent();
    }

    appliesToSiIconCLicked() {
        this.element.appliesToSi = this.element.isValidationIconDisabled ? this.element.appliesToSi : !this.element.appliesToSi;
        this.iconChangeEvent();
    }

    printIconCLicked() {
        this.element.canPrint = this.element.isValidationIconDisabled ? this.element.canPrint : !this.element.canPrint;
        this.iconChangeEvent();
    }

    editWithoutReversingIconClicked() {
        this.element.canEditWithoutReversing = this.element.isValidationIconDisabled ? this.element.canEditWithoutReversing : !this.element.canEditWithoutReversing;
        this.iconChangeEvent();
    }

    iconChangeEvent() {
        if (!this.element.isValidationIconDisabled && this.element.typeCodeChangeEvent) {
            this.element.typeCodeChangeEvent();
        }
    }
}
