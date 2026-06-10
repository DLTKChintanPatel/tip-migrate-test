import { Component, ElementRef, Input, OnChanges, OnInit, ViewChild, ChangeDetectionStrategy, ChangeDetectorRef, SimpleChanges, input, signal, effect, computed, viewChild } from '@angular/core';
import lodash from 'lodash';
import { TipQaUiElement } from '../tip-qa-ui.types';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AutoGrowableTextBoxComponent } from '../auto-growable-text-box/auto-growable-text-box.component';

@Component({
  selector: 'tip-qa-ui-label',
  templateUrl: './tip-qa-ui-label.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        AutoGrowableTextBoxComponent
    ]
})



export class TipQaUiLabelComponent{
    element = input.required<TipQaUiElement>();
    parentSelector = input<string>();
    lang = input<any>(); // Accept both Map and plain object
    siblingSelectorToNegate = input<string>();
    extraSpace = input<number>();
    alternateLabelId = input<string>();
    fontClass = input<string>();

    editableLabelElement = viewChild<ElementRef>('editableLabelElement');

    editable = signal<boolean>(false);
    segmentLabelEditing = signal<boolean>(false);
    sortableParent: any;
    displayLabelId = computed(() => {
        const alternateLabelIdVal = this.alternateLabelId();
        const elementVal = this.element();

        const newLabelId = alternateLabelIdVal? alternateLabelIdVal: elementVal.displayLabelID;
        return newLabelId || '';
    });

    // Computed signal for label text
    labelText = computed(() => {
        const langVal = this.lang();
        const labelId = this.displayLabelId();
        const el = this.element();

        // Return translation if exists, otherwise label, otherwise labelId
        if (langVal && langVal[labelId]) {
            return langVal[labelId];
        }
        return el.label || labelId;
    });


    constructor(private cdr: ChangeDetectorRef) {
        this.editable.set(false);
        this.sortableParent = null;
    }

    startSegmentLabelEdit(): void {
        const el = this.element() as any;
        if (el.segmentLabelEditEnabled && !this.editable()) {
            if (el.onSegmentLabelStartEdit) {
                const currentLabel = el.segmentLabel || el.defaultSegmentLabel ||
                    (this.lang() && this.lang()[this.displayLabelId()]) ||
                    this.element().label;
                el.onSegmentLabelStartEdit(currentLabel);
                return;
            }
            if (!el.segmentLabel) {
                el.segmentLabel = el.defaultSegmentLabel ||
                    (this.lang() && this.lang()[this.displayLabelId()]) ||
                    this.element().label;
            }
            this.segmentLabelEditing.set(true);
        }
    }

    onSegmentLabelInputChange(newLabel: string): void {
        const el = this.element() as any;
        el.segmentLabel = newLabel;
    }

    finishSegmentLabelEdit(): void {
        if (this.segmentLabelEditing()) {
            this.segmentLabelEditing.set(false);
            const el = this.element() as any;
            if (el.onSegmentLabelEdit) {
                el.onSegmentLabelEdit(el.segmentLabel);
            }
        }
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

        if (el?.localizationService?.modifiedLang) {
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

        if (el?.localizationService?.modifiedLang) {
            el.localizationService.modifiedLang[displayId] = newLabel;
            el.localizationService.modifyingLabel(displayId);
        }
    }
}
