import { AfterViewInit, Component, Input, Output, EventEmitter, ViewChild} from '@angular/core';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import { TipAttachmentBarComponent } from '../tip-attachment-bar/tip-attachment-bar.component';
import { GridComponent } from '../grid/grid.component';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import { TipQaDropDownSelectOptions, TipQaUiElement } from '../tip-qa-ui/tip-qa-ui.types';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { EventInfo } from 'devextreme/events';
import dxHtmlEditor from 'devextreme/ui/html_editor';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { PersonnelIdFindFormComponent, PersonnelIdFindFormEvent } from '../../common/findFormAngular/personnelIdFindForm/personnelIdFindForm.component';

@Component({
  selector: 'tip-popup-ui-elements',
  templateUrl: './tip-popup-ui-elements.html'
})

export class TipPopupUiElements implements AfterViewInit {
    @Input() element: TipQaUiElement;
    @Input() lang: any;
    name: string;
    vari: Array<Map<string, string>>
    
    @ViewChild(TipAttachmentBarComponent) attachmentBarComponent: TipAttachmentBarComponent;
    @ViewChild(GridComponent) gridComponent: GridComponent;

    tipSharedService: TipSharedService;
     
    // CRUD Event Emitters
    @Output() addRecordClicked = new EventEmitter<TipQaUiElement>();
    @Output() deleteRecordClicked = new EventEmitter<TipQaUiElement>();
    @Output() saveRecordClicked = new EventEmitter<TipQaUiElement>();
    @Output() cancelRecordClicked = new EventEmitter<TipQaUiElement>();
    personnelIdFindForm = new LazyLoadedChildHelper<PersonnelIdFindFormComponent>();
    @ViewChild(PersonnelIdFindFormComponent) set personnelIdFindFormInit(element: PersonnelIdFindFormComponent) {
        this.personnelIdFindForm.componentSetter(element);
    }
    gridKey: any;
    constructor(angularDataService: AngularDataService, tipSharedService :TipSharedService) {
        this.name = 'tipPopupUi';
        this.vari = angularDataService.returnLanguage();
        this.tipSharedService = tipSharedService;
    }

    ngAfterViewInit(): void {
        this.element.dataGrid = this.gridComponent;
        this.element.attachmentBarComponent = this.attachmentBarComponent;
    }

    helpModalListener(name: string, helpPage: string, element: string) : void {
        this.tipSharedService.tipHelpModalService.helpModalListener(name, helpPage, element);
    }

    isString(value: any): boolean {
        return typeof value === 'string' || value instanceof String;
    }

    getDropDownList(): TipQaDropDownSelectOptions[]{
        return this.isString(this.element.dropdownselection) ? this.element.dataSource[this.element.dropdownselection.toString()] : this.element.dropdownselection;
    }

    checkifFieldIsNullOrUndefined(field: Object) {
        return isNullOrUndefined(field);
    }

    htmlEditorOnContentReady(e: EventInfo<dxHtmlEditor>) {
        let instance = e.component;
        let quillInstane = instance.getQuillInstance();
        quillInstane.on('text-change', (delta, oldDelta, source) => {
            if (source == 'user') {
                this.element.ngChangeEvent && this.element.ngChangeEvent(new Event("text-change"), this.element)
            }
        });
    }

    // Grid navigation methods
    firstRecord(gridElement: TipQaUiElement): void {
        const visibleRecords = gridElement.gridPopup?.currentGridData?.length || 0;
        if (gridElement.gridPopup && visibleRecords > 0) {
            gridElement.gridPopup.selectedIndex = 0;
            this.selectGridRow(gridElement.gridPopup.selectedIndex);
        }
    }

    prevRecord(gridElement: TipQaUiElement): void {
        const currentIndex = gridElement.gridPopup?.selectedIndex || 0;
        if (gridElement.gridPopup && currentIndex > 0) {
            gridElement.gridPopup.selectedIndex = currentIndex - 1;
            this.selectGridRow(gridElement.gridPopup.selectedIndex);
        }
    }

    nextRecord(gridElement: TipQaUiElement): void {
        const currentIndex = gridElement.gridPopup?.selectedIndex || 0;
        const visibleRecords = gridElement.gridPopup?.currentGridData?.length || 0;
        if (gridElement.gridPopup && currentIndex < visibleRecords - 1) {
            gridElement.gridPopup.selectedIndex = currentIndex + 1;
            this.selectGridRow(gridElement.gridPopup.selectedIndex);
        }
    }

    lastRecord(gridElement: TipQaUiElement): void {
        const visibleRecords = gridElement.gridPopup?.currentGridData?.length || 0;
        if (gridElement.gridPopup && visibleRecords > 0) {
            gridElement.gridPopup.selectedIndex = visibleRecords - 1;
            this.selectGridRow(gridElement.gridPopup.selectedIndex);
        }
    }

    private selectGridRow(index: number): void {
        if (this.gridComponent && this.element.gridPopup?.currentGridData) {
            const dataGrid = this.gridComponent.getGridInstance();
            if (dataGrid) {
                const rowData = this.element.gridPopup.currentGridData[index];
                if (rowData) {
                    const visualGridIndex = dataGrid.getRowIndexByKey(rowData);
                    if (visualGridIndex >= 0) {
                        dataGrid.selectRowsByIndexes([visualGridIndex]);
                        dataGrid.navigateToRow(rowData);
                    }
                }
            }
        }
    }

    allowFirst(gridElement: TipQaUiElement): boolean {
        if (gridElement.gridPopup?.gridDataEdited) return false;
        const currentIndex = gridElement.gridPopup.selectedIndex || 0;
        return currentIndex > 0;
    }

    allowPrev(gridElement: TipQaUiElement): boolean {
        if (gridElement.gridPopup?.gridDataEdited) return false;
        const currentIndex = gridElement.gridPopup.selectedIndex || 0;
        return currentIndex > 0;
    }

    allowNext(gridElement: TipQaUiElement): boolean {
        if (gridElement.gridPopup?.gridDataEdited) return false;
        const currentIndex = gridElement.gridPopup.selectedIndex || 0;
        const visibleRecords = gridElement.gridPopup.currentGridData?.length || 0;
        return currentIndex < visibleRecords - 1;
    }

    allowLast(gridElement: TipQaUiElement): boolean {
        if (gridElement.gridPopup?.gridDataEdited) return false;
        const currentIndex = gridElement.gridPopup.selectedIndex || 0;
        const visibleRecords = gridElement.gridPopup.currentGridData?.length || 0;
        return currentIndex < visibleRecords - 1;
    }

    // CRUD Button Methods
    addRecord(gridElement: TipQaUiElement): void {
        this.addRecordClicked.emit(gridElement);
    }

    deleteRecord(gridElement: TipQaUiElement): void {
        this.deleteRecordClicked.emit(gridElement);
    }

    saveRecord(gridElement: TipQaUiElement): void {
        this.saveRecordClicked.emit(gridElement);
    }

    cancelRecord(gridElement: TipQaUiElement): void {
        this.cancelRecordClicked.emit(gridElement);
    }

    // CRUD Button State Methods
    canAddRecord(gridElement: TipQaUiElement): boolean {
        return !gridElement.gridPopup?.gridDataEdited;
    }

    canDeleteRecord(gridElement: TipQaUiElement): boolean {
        return !gridElement.gridPopup?.gridDataEdited &&
               gridElement.gridPopup?.selectedIndex >= 0 &&
               gridElement.gridPopup?.currentGridData?.length > 0;
    }

    canSaveRecord(gridElement: TipQaUiElement): boolean {
        return gridElement.gridPopup?.gridDataEdited &&
               !gridElement.gridPopup?.saveDataDisable;
    }

    canCancelRecord(gridElement: TipQaUiElement): boolean {
        return gridElement.gridPopup?.gridDataEdited;
    }

    openPersonnelIdFindForm(index: number): void {
        if (this.element.dataGrid) {
            const datagrid = this.element.dataGrid.getGridInstance();
            this.gridKey = datagrid.getKeyByRowIndex(index);
            this.personnelIdFindForm.loadComponent().then(element => {
                element.showFindForm();
            });
        }
    }

    personnelIdFindFormGridClickOK(rows: PersonnelIdFindFormEvent): void {
        if (rows && rows[0] && this.gridKey && this.element.gridPopup?.personnelIdFieldMapping) {
            // Use the field mapping configuration to update grid fields
            const mapping = this.element.gridPopup.personnelIdFieldMapping;
            const findFormData = rows[0];
            Object.keys(mapping).forEach(gridField => {
                const findFormField = mapping[gridField];
                if (findFormData[findFormField] !== undefined) {
                    this.gridKey[gridField] = findFormData[findFormField];
                }
            });
            // Set editing flags
            this.element.gridPopup.gridDataEdited = true;
            this.element.gridPopup.saveDataDisable = false;
        }
    }

    onPersonnelIdValueChanged(event: any, options: any): void {
        // Set editing flags when user manually types
        if (this.element.gridPopup) {
            this.element.gridPopup.gridDataEdited = true;
            this.element.gridPopup.saveDataDisable = false;
        }
    }
}
