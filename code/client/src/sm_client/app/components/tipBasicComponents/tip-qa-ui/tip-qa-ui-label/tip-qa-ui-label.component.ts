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
    sortableParent: any;
    displayLabelId: string;
    watchValue: string;


    constructor(private cdr: ChangeDetectorRef) {
        this.name = 'tipQaUiLabel';
        this.editable = false;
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
}
