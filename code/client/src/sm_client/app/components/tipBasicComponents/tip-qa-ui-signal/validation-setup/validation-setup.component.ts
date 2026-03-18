import { Component, input, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipQaUiElement } from '../tip-qa-ui.types';

@Component({
  selector: 'validation-setup',
  templateUrl: './validation-setup.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],})

export class ValidationSetupComponent {
    // ✨ Signal inputs
    element = input.required<TipQaUiElement>();
    lang = input<Map<string, string>>();
    refreshDataSource = input<number>();

  
    lockIconClicked(): void {
        const el = this.element();
        el.isLocked = el.isValidationIconDisabled ? el.isLocked : !el.isLocked;
        this.iconChangeEvent();
    }

    lookUpIconClicked(): void {
        const el = this.element();
        el.validationType = el.isValidationIconDisabled ? el.validationType : el.validationType == 'L' ? 'O' : 'L';
        this.iconChangeEvent();
    }

    allowNullIconCLicked(): void {
        const el = this.element();
        el.validationType = el.isValidationIconDisabled ? el.validationType : el.validationType == 'N'?  'O' : 'N';
        this.iconChangeEvent();
    }

    requiredIconCLicked(): void {
        const el = this.element();
        el.forceRequired = el.isValidationIconDisabled ? el.forceRequired : !el.forceRequired;
        this.iconChangeEvent();
    }

    flowOverIconCLicked(): void {
        const el = this.element();
        el.canFlowOver = (el.isValidationIconDisabled || el.isFlowOverIconDisabled) ? el.canFlowOver : !el.canFlowOver;
        this.iconChangeEvent();
    }

    validateIconCLicked(): void {
        const el = this.element();
        el.validationType = el.isValidationIconDisabled ? el.validationType : el.validationType == 'V'? 'O' : 'V';
        this.iconChangeEvent();
    }

    appliesToSiIconCLicked(): void {
        const el = this.element();
        el.appliesToSi = el.isValidationIconDisabled ? el.appliesToSi : !el.appliesToSi;
        this.iconChangeEvent();
    }

    printIconCLicked(): void {
        const el = this.element();
        el.canPrint = el.isValidationIconDisabled ? el.canPrint : !el.canPrint;
        this.iconChangeEvent();
    }

    editWithoutReversingIconClicked(): void {
        const el = this.element();
        el.canEditWithoutReversing = el.isValidationIconDisabled ? el.canEditWithoutReversing : !el.canEditWithoutReversing;
        this.iconChangeEvent();
    }

    iconChangeEvent(): void {
        const el = this.element();
        if (!el.isValidationIconDisabled && el.typeCodeChangeEvent) {
            el.typeCodeChangeEvent();
        }
    }
}
