import { Component, ElementRef, Input, OnChanges, OnInit, ViewChild, ChangeDetectionStrategy, ChangeDetectorRef, SimpleChanges, input, signal, effect, computed, viewChild } from '@angular/core';
import lodash from 'lodash';
import { TipQaUiElement } from '../tip-qa-ui.types';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'tip-qa-ui-label',
  templateUrl: './tip-qa-ui-label.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ]
})



export class TipQaUiLabelComponent{
    element = input.required<TipQaUiElement>();
    parentSelector = input<string>();
    lang = input<Map<string, string>>();
    siblingSelectorToNegate = input<string>();
    extraSpace = input<number>();
    alternateLabelId = input<string>();
    fontClass = input<string>();

    editableLabelElement = viewChild<ElementRef>('editableLabelElement');

    editable = signal<boolean>(false);
    sortableParent: any;
    displayLabelId = computed(() => {
        const alternateLabelIdVal = this.alternateLabelId();
        const elementVal = this.element();

        const newLabelId = alternateLabelIdVal? alternateLabelIdVal: elementVal.displayLabelID;
        return newLabelId || '';
    });


    constructor(private cdr: ChangeDetectorRef) {
        this.editable.set(false);
        this.sortableParent = null;
    }

    startLabelEdit($event: Event) {
        const el = this.element();
        const editableElement = this.editableLabelElement();
        if (el.labelEditEnabled && el.localizationService) {
            if (editableElement.nativeElement) {
                let labelElement = $(editableElement.nativeElement);
                this.sortableParent = labelElement.closest('.tip-ui-sortable-container');
                if (this.sortableParent && this.sortableParent.sortable) {
                    this.sortableParent.sortable('disable');
                }
                $event.stopImmediatePropagation();
                this.editable.set(true);
            }
        }
    }

    finishLabelEdit(): void {
        if (this.sortableParent) {
            this.sortableParent.sortable('enable');
            this.sortableParent = null;
        }
        const el = this.element();
        const displayId = this.displayLabelId();

        if (el?.localizationService) {
            let text = el.localizationService.modifiedLang[displayId];
            if (text) {
                text = text.trim();
            }
            el.localizationService.labelModificationCompleted(displayId, text);
        }
        this.editable.set(false);
    }

    textValueChanged(newLabel: string): void {
        const el = this.element();
        const displayId = this.displayLabelId();

        if (el?.localizationService) {
            el.localizationService.modifiedLang[displayId] = newLabel;
            el.localizationService.modifyingLabel(displayId);
        }
    }
}
