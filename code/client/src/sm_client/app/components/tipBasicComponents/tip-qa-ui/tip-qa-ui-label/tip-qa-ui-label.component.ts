import { Component, ElementRef, Input, OnChanges, OnInit, ViewChild, ChangeDetectionStrategy, ChangeDetectorRef, SimpleChanges, input } from "@angular/core";
import lodash from 'lodash';
import { TipQaUiElement } from '../tip-qa-ui.types';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AutoGrowableTextBoxComponent } from "../auto-growable-text-box/auto-growable-text-box.component";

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



export class TipQaUiLabelComponent implements OnInit, OnChanges {
    @Input() element: TipQaUiElement;
    @Input() parentSelector: string;
    lang = input<Map<string, string>>();
    @Input() siblingSelectorToNegate: string;
    @Input() extraSpace: number;
    @Input() alternateLabelId: string;
    @Input() fontClass: string;

    @ViewChild('editableLabelElement', { static: false }) editableLabelElement: ElementRef;

    name: string;
    editable: boolean;
    segmentLabelEditing: boolean;
    sortableParent: any;
    displayLabelId: string;
    watchValue: string;


    constructor(private cdr: ChangeDetectorRef) {
        this.name = 'tipQaUiLabel';
        this.editable = false;
        this.segmentLabelEditing = false;
        this.sortableParent = null;
        this.displayLabelId = '';
    }

    ngOnInit(): void {
        this.initialize();
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (!lodash.isEqual(this.watchValue, this.deNull(this.alternateLabelId) + "#" + this.deNull(this.element.displayLabelID))) {
            this.watchValue = this.deNull(this.alternateLabelId) + "#" + this.deNull(this.element.displayLabelID)
            this.setDisplayLabelId();
            this.cdr.markForCheck();
        }
    }

    initialize(): void {
        this.setDisplayLabelId();
    }

    setDisplayLabelId(): void {
        this.displayLabelId = this.alternateLabelId ? this.alternateLabelId : this.element.displayLabelID;
    }

    get segmentDisplayLabel(): string {
        const el = this.element as any;
        return el.defaultSegmentLabel || this.element.label;
    }

    get showLabelInfoIcon(): boolean {
        return !!(this.element as any).defaultSegmentLabel;
    }

    deNull(str: string): string {
        return str ? str : '';
    }

    startLabelEdit($event: Event) {
        if (this.element.labelEditEnabled && this.element.localizationService) {
            if (this.editableLabelElement.nativeElement) {
                let labelElement = $(this.editableLabelElement.nativeElement);
                this.sortableParent = labelElement.closest('.tip-ui-sortable-container');
                if (this.sortableParent && this.sortableParent.sortable) {
                    this.sortableParent.sortable('disable');
                }
                $event.stopImmediatePropagation();
                this.editable = true;
                // Trigger change detection for OnPush strategy
                this.cdr.markForCheck();
            }
        }
    }

    finishLabelEdit(): void {
        if (this.sortableParent) {
            this.sortableParent.sortable('enable');
            this.sortableParent = null;
        }
        if (this.element.localizationService) {
            let text = this.element.localizationService.modifiedLang[this.displayLabelId];
            if (text) {
                text = text.trim();
            }
            this.element.localizationService.labelModificationCompleted(this.displayLabelId, text);
        }
        this.editable = false;
        // Trigger change detection for OnPush strategy
        this.cdr.markForCheck();
    }

    textValueChanged(newLabel: string): void {
        this.element.localizationService.modifiedLang[this.displayLabelId] = newLabel;
        this.element.localizationService.modifyingLabel(this.displayLabelId);
        // Trigger change detection for OnPush strategy
        this.cdr.markForCheck();
    }

    startSegmentLabelEdit(): void {
        const el = this.element as any;
        if (el.segmentLabelEditEnabled && !this.editable) {
            if (el.onSegmentLabelStartEdit) {
                const currentLabel = el.segmentLabel || el.defaultSegmentLabel ||
                    (this.lang?.() && this.lang()?.[this.displayLabelId]) ||
                    this.element.label;
                el.onSegmentLabelStartEdit(currentLabel);
                return;
            }
            if (!el.segmentLabel) {
                el.segmentLabel = el.defaultSegmentLabel ||
                    (this.lang?.() && this.lang()?.[this.displayLabelId]) ||
                    this.element.label;
            }
            this.segmentLabelEditing = true;
            this.cdr.detectChanges();
        }
    }

    finishSegmentLabelEdit(): void {
        if (this.segmentLabelEditing) {
            this.segmentLabelEditing = false;
            const el = this.element as any;
            if (el.onSegmentLabelEdit) {
                el.onSegmentLabelEdit(el.segmentLabel);
            }
            this.cdr.detectChanges();
        }
    }
}
