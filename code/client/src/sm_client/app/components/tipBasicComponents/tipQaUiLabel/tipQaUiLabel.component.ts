import { Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output } from '@angular/core';
import lodash from 'lodash';
import { TipQaUiElement } from '../tipQaUi/tipqaUi.types';

@Component({
  selector: 'tipQa-ui-label',
  templateUrl: './tipQaUiLabel.html'
})



export class TipQaUiLabelComponent implements OnInit, OnChanges {
    @Input() element: TipQaUiElement;
    @Output() elementChange = new EventEmitter();
    @Input() parentSelector: string;
    @Input() lang: any;
    @Input() siblingSelectorToNegate: string;
    @Input() extraSpace: string;
    @Input() alternateLabelId: string;
    @Input() fontClass: string;
    name: string;
    editable: boolean;
    sortableParent: any;
    displayLabelId: string;
    watchValue: string;

    
    constructor() {
        this.name = 'tipQaUiLabel';
        this.editable = false;
        this.sortableParent = null;
        this.displayLabelId = '';
    }

    ngOnInit(): void {
        this.initialize();
    }

    ngOnChanges(): void {
        if (!lodash.isEqual(this.watchValue, this.deNull(this.alternateLabelId) + "#" + this.deNull(this.element.displayLabelID))) {
            this.watchValue = this.deNull(this.alternateLabelId) + "#" + this.deNull(this.element.displayLabelID)
            this.setDisplayLabelId();
        }
        this.elementChange.emit(this.element);
    }

    initialize() {
        this.setDisplayLabelId();
    }

    setDisplayLabelId() {
        this.displayLabelId = this.alternateLabelId ? this.alternateLabelId : this.element.displayLabelID;
    }

    deNull(str) {
        return str ? str : '';
    }

    startLabelEdit($event) {
        if (this.element.labelEditEnabled && this.element.localizationService) {
            if ($event && $event.target) {
                let labelElement = $event.target;
                this.sortableParent = $(labelElement).closest('[ui-sortable]');
                // without disabling sortable element, blur event does not work properly
                if (this.sortableParent && this.sortableParent.sortable) {
                    this.sortableParent.sortable('disable');
                }
                $event.stopPropagation();
                this.editable = true;
            }
        }
    }

    finishLabelEdit() {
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
    }
    
}
