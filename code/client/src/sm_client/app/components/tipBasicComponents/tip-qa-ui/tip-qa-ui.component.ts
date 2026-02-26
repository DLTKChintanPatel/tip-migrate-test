import { AfterViewInit, Component, Input, ViewChild, ChangeDetectionStrategy, ChangeDetectorRef, OnChanges, SimpleChanges, OnInit, OnDestroy, DoCheck } from '@angular/core';
import { GroupedSelectionOptions, TipQaDropDownSelectOptions, TipQaUiElement } from './tip-qa-ui.types';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import {dateToFrmtDateDetailed} from '../../../utils/dateUtils'
import { TipAttachmentBarComponent } from '../tip-attachment-bar/tip-attachment-bar.component';
import { DxDataGridComponent } from 'devextreme-angular';
import { GridComponent } from '../grid/grid.component';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import dxHtmlEditor, { Properties } from "devextreme/ui/html_editor";
import { EventInfo } from 'devextreme/events';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { setupEditorLinkHandlers } from '../../../utils/dxUtils/dxHtmlUtils';

interface TipQaUiState {
    elementValue: any;
    readOnlyState: any;
    attachmentLen: any;
    isRequired: any;
    isVisible: any;
    drawRedBorder: any;
}

@Component({
  selector: 'tip-qa-ui',
  templateUrl: './tip-qa-ui.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class TipQaUiComponent implements AfterViewInit, OnChanges, OnInit, OnDestroy, DoCheck {
    @Input() element: TipQaUiElement;
    @Input() lang: Map<string, string>;
    name: string;
    uniqueGroups: string[]; 
    groupedSelectionOptions: GroupedSelectionOptions[]; 
    dropDownSelectionOptions: TipQaDropDownSelectOptions[] = [];
    checkBoxValue: boolean;
    vari: Array<Map<string, string>>
    
    @ViewChild(TipAttachmentBarComponent) attachmentBarComponent: TipAttachmentBarComponent;
    @ViewChild(GridComponent) gridComponent: GridComponent;

    tipSharedService: TipSharedService;
    private changeTimeout: any;
    private previousState: TipQaUiState | null = null;
    private quillTextChangeHandler: ((...args: any[]) => void) | null = null;
    private quillInstance: any = null;
    
    constructor(angularDataService: AngularDataService, tipSharedService: TipSharedService, private cdr: ChangeDetectorRef) {
        this.name = 'tipQaUi';
        this.vari = angularDataService.returnLanguage();
        this.tipSharedService = tipSharedService;
    }

    ngOnInit(): void {
        if (this.element) {
            this.updatePreviousState();
            this.cdr.markForCheck();
        }
    }

    ngAfterViewInit(): void {
        this.element.dataGrid = this.gridComponent;
        this.element.attachmentBarComponent = this.attachmentBarComponent;
        this.updatePreviousState();
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['element']) {
            this.updatePreviousState();
            this.cdr.markForCheck();
        }
    }

    ngDoCheck(): void {
        const currentState = this.getCurrentState();
        if (this.hasStateChanged(currentState)) {
            this.previousState = currentState;
            this.cdr.markForCheck();
        }
    }

    ngOnDestroy(): void {
        if (this.changeTimeout) {
            clearTimeout(this.changeTimeout);
        }
        if (this.quillTextChangeHandler && this.quillInstance) {
            this.quillInstance.off('text-change', this.quillTextChangeHandler);
            this.quillTextChangeHandler = null;
            this.quillInstance = null;
        }
    }

    private getElementCurrentValue(): any {
        if (!this.element) return null;
        
        // Check the actual bound value in dataSource
        if (this.element.dataSource && this.element.bindValue) {
            return this.element.dataSource[this.element.bindValue];
        }
        
        // Fallback to other possible value properties
        return this.element.defaultValue || this.element.inputBindValue || null;
    }

    //Create listeners for the modal help and calls the help. Only one will run at a time (the last thing the user gets into focus).
    helpModalListener(name: string, helpPage: string, element: string) : void {
        this.tipSharedService.tipHelpModalService.helpModalListener(name, helpPage, element);
    }

    dateToFrmtDateDetailedCorrectHours(dateObj: Date) : string {
        return dateToFrmtDateDetailed(dateObj);
    }

    getElement() : TipQaUiElement {
        return this.element;
    }

    getElementId() : string|number {
        return this.element.id;
    }

    getGridInstance() : DxDataGridComponent["instance"] {
        return this.gridComponent.getGridInstance();
    }

    getAttachmentBarComponent() : TipAttachmentBarComponent {
        return this.attachmentBarComponent;
    }

    isString(value: any): boolean {
        return typeof value === 'string' || value instanceof String;
    }

    getDropDownList(): TipQaDropDownSelectOptions[]{
        return this.isString(this.element.dropdownselection) ? this.element.dataSource[this.element.dropdownselection.toString()] : this.element.dropdownselection;
    }

    getElementTypesWithTextArea(): string[] {
        return ["attachmentbarWithTextarea", "textarea", "attachmentbarWithTextareaAndButton"];
    }

    htmlEditorOnContentReady(e: EventInfo<dxHtmlEditor>) {
        let instance = e.component;
        let quillInstane = instance.getQuillInstance();
        // Performance optimizations for faster typing
        if (quillInstane) {
            // Optimize Quill's update cycle for faster typing
            if (quillInstane.options && quillInstane.options.modules && quillInstane.options.modules.keyboard) {
                quillInstane.options.modules.keyboard.delay = 0;
            }

            // Reduce history overhead during typing
            if (quillInstane.history) {
                quillInstane.history.delay = 1000;
                quillInstane.history.maxStack = 50;
            }

            // Disable spell checking to reduce overhead
            const container = quillInstane.container;
            if (container) {
                container.setAttribute('spellcheck', 'false');
            }

            const editorContent = container != null ? container.querySelector('.ql-editor') : null;
            if (editorContent) {
                setupEditorLinkHandlers(editorContent, () => instance.option('readOnly'));
            }

            // Remove any previously registered handler to prevent listener accumulation
            // across multiple onContentReady calls (e.g. on repaints)
            if (this.quillTextChangeHandler && this.quillInstance) {
                this.quillInstance.off('text-change', this.quillTextChangeHandler);
            }
            this.quillInstance = quillInstane;
            this.quillTextChangeHandler = (delta, oldDelta, source) => {
                if (source == 'user') {
                    clearTimeout(this.changeTimeout);
                    this.changeTimeout = setTimeout(() => {
                        this.element.ngChangeEvent && this.element.ngChangeEvent(new Event("text-change"), this.element);
                        this.cdr.markForCheck();
                    }, 50);
                }
            };
            quillInstane.on('text-change', this.quillTextChangeHandler);
        }
    }

    checkifFieldIsNullOrUndefined(field: Object) {
        return isNullOrUndefined(field);
    }

    private getCurrentState(): TipQaUiState {
        return {
            elementValue: this.getElementCurrentValue(),
            readOnlyState: this.element?.isReadOnly,
            attachmentLen: this.element?.attachmentBarComponent?.coreComponent?.attachments?.length,
            isRequired: this.element?.isRequired,
            isVisible: this.element?.isVisible,
            drawRedBorder: this.element?.drawRedBorder
        };
    }

    private updatePreviousState(): void {
        this.previousState = this.getCurrentState();
    }

    private hasStateChanged(currentState: TipQaUiState): boolean {
        if (!this.previousState) return true;
        return (Object.keys(currentState) as (keyof TipQaUiState)[]).some(
            key => currentState[key] !== this.previousState![key]
        );
    }
}
