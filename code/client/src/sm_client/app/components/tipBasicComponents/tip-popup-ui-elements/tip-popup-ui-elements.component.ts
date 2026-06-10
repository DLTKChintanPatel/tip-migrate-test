import { AfterViewInit, Component, Input, Output, EventEmitter, ViewChild, input, OnChanges, SimpleChanges } from "@angular/core";
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipAttachmentBarComponent } from '../tip-attachment-bar/tip-attachment-bar.component';
import { GridComponent } from '../grid/grid.component';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import { TipQaDropDownSelectOptions, TipQaUiElement } from '../tip-qa-ui/tip-qa-ui.types';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { removeFontOnPasteFromHtml } from '../../../utils/dxUtils/dxHtmlUtils';
import { EventInfo } from 'devextreme/events';
import dxHtmlEditor from 'devextreme/ui/html_editor';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { PersonnelIdFindFormComponent, PersonnelIdFindFormEvent } from '../../common/findFormAngular/personnelIdFindForm/personnelIdFindForm.component';
import { JobCodeFindFormComponent } from '../../common/findFormAngular/jobCodeFindForm/jobCodeFindForm.component';
import { TmJobCode } from 'src/sm_client/app/common/dataservice/domain/tmJobCode.model';
import { TipDateFieldModule } from '../tip-date-field/tip-date-field.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { ValidationSetupComponent } from '../tip-qa-ui/validation-setup/validation-setup.component';
import { TipQaUiLabelComponent } from '../tip-qa-ui/tip-qa-ui-label/tip-qa-ui-label.component';
import { TipDateFieldComponent } from '../tip-date-field/tip-date-field.component';
import { DxTextAreaModule } from 'devextreme-angular/ui/text-area';

@Component({
  selector: 'tip-popup-ui-elements',
  templateUrl: './tip-popup-ui-elements.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        DxHtmlEditorModule,
        FormsModule,
        TipAttributeDirectivesModule,
        DxTextAreaModule,
        TipQaUiLabelComponent,
        TipDateFieldComponent,
        TipAttributeDirectivesModule,
        ValidationSetupComponent,
        GridComponent,
        PersonnelIdFindFormComponent,
        JobCodeFindFormComponent
    ],})

export class TipPopupUiElements implements AfterViewInit, OnChanges {
    @Input() element: TipQaUiElement;
    lang = input<any>();
    name: string;

    @ViewChild(TipAttachmentBarComponent) attachmentBarComponent: TipAttachmentBarComponent;
    @ViewChild(GridComponent) gridComponent: GridComponent;

    tipSharedService: TipSharedService;
    angularDataService: AngularDataService;

    // CRUD Event Emitters
    @Output() addRecordClicked = new EventEmitter<TipQaUiElement>();
    @Output() deleteRecordClicked = new EventEmitter<TipQaUiElement>();
    @Output() saveRecordClicked = new EventEmitter<TipQaUiElement>();
    @Output() cancelRecordClicked = new EventEmitter<TipQaUiElement>();
    personnelIdFindForm = new LazyLoadedChildHelper<PersonnelIdFindFormComponent>();
    @ViewChild(PersonnelIdFindFormComponent) set personnelIdFindFormInit(element: PersonnelIdFindFormComponent) {
        this.personnelIdFindForm.componentSetter(element);
    }
    jobCodeFindForm = new LazyLoadedChildHelper<JobCodeFindFormComponent>();
    @ViewChild(JobCodeFindFormComponent) set jobCodeFindFormInit(element: JobCodeFindFormComponent) {
        this.jobCodeFindForm.componentSetter(element);
    }
    gridKey: any;
    constructor(angularDataService: AngularDataService, tipSharedService :TipSharedService) {
        this.name = 'tipPopupUi';
        this.tipSharedService = tipSharedService;
        this.angularDataService = angularDataService;
    }

    ngAfterViewInit(): void {
        this.element.dataGrid = this.gridComponent;
        this.element.attachmentBarComponent = this.attachmentBarComponent;
    }

    ngOnChanges(changes: SimpleChanges): void {
        // When the popup is reopened with a new CA record, Angular reuses this component
        // (trackByIndex) and the @Input `element` is replaced — but ngAfterViewInit doesn't
        // re-run. So the new element's dataGrid stays undefined, breaking the popup-component
        // CRUD callbacks (saveGridRecord, cancelGridChanges) which check `element.dataGrid`.
        if (changes['element'] && this.element && this.gridComponent) {
            this.element.dataGrid = this.gridComponent;
        }
    }

    helpModalListener(name: string, helpPage: string, element: string) : void {
        this.tipSharedService.tipHelpModalService.helpModalListener(name, helpPage, element);
    }

    isString(value: any): boolean {
        return typeof value === 'string' || value instanceof String;
    }

    getDropDownList(): TipQaDropDownSelectOptions[]{
        return this.isString(this.element.dropdownselection) ? this.element.dataSource[this.element.dropdownselection.toString()] : this.element.dropdownselection as TipQaDropDownSelectOptions[];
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
        // Bug #2599197: Store DevExtreme instance so setupEmptyTableCleanup can clear via option() API
        quillInstane._dxInstance = instance;
        removeFontOnPasteFromHtml(quillInstane);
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
        return gridElement.gridPopup?.editable && !gridElement.gridPopup?.gridDataEdited;
    }

    canDeleteRecord(gridElement: TipQaUiElement): boolean {
        return gridElement.gridPopup?.editable &&
               !gridElement.gridPopup?.gridDataEdited &&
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
            // Update edited record index and set editing flags
            this.setEditingState();
        }
    }

    onPersonnelIdValueChanged(event: any, options: any): void {
        // Update grid data when user manually types
        if (options.data && event.value !== undefined) {
            options.data.personnelId = event.value;
        }

        if (this.element.dataGrid && options.rowIndex !== undefined) {
            const datagrid = this.element.dataGrid.getGridInstance();
            this.gridKey = datagrid.getKeyByRowIndex(options.rowIndex);
        }
        // Set editing flags and update edited record index
        this.setEditingState();
        const personnelId = event.value;
        if (personnelId && personnelId.trim() && this.gridKey && this.element.gridPopup?.personnelIdFieldMapping) {
            const requestDTO = {
                personnelId: personnelId.trim(),
                businessUnit: this.angularDataService.getUser().getUserData().businessUnit
            };

            this.angularDataService.findPersonnelIdList(requestDTO).subscribe({
                next: (data) => {
                    if (data && data.personnelIdList && data.personnelIdList.length > 0) {
                        const selectedRecord = data.personnelIdList[0];
                        const mapping = this.element.gridPopup.personnelIdFieldMapping;
                        Object.keys(mapping).forEach(gridField => {
                            const findFormField = mapping[gridField];
                            if (selectedRecord[findFormField] !== undefined) {
                                this.gridKey[gridField] = selectedRecord[findFormField];
                            }
                        });
                        this.setEditingState();
                    }
                },
                error: (error) => {
                    console.error('Error fetching personnel data:', error);
                }
            });
        }
    }


    openJobCodeFindForm(index: number): void {
        if (this.element.dataGrid) {
            const datagrid = this.element.dataGrid.getGridInstance();
            this.gridKey = datagrid.getKeyByRowIndex(index);
            this.jobCodeFindForm.loadComponent().then(element => {
                element.showFindForm();
            });
        }
    }

    onJobCodeValueChanged(event: any, options: any): void {
        // Transform to uppercase and update grid data
        if (options.data && event.value !== undefined) {
            const originalValue = options.data.jobCode || '';
            const newValue = event.value.toUpperCase();

            options.data.jobCode = newValue;

            // Only clear job code description if value actually changed
            if (originalValue !== newValue) {
                options.data.jobCodeDesc = '';
            }
        }

        // Set editing flags and update edited record index
        this.setEditingState();
    }

    jobCodeFindFormGridClickOK(rows: TmJobCode[]): void {
        if (rows && rows[0] && this.gridKey && this.element.gridPopup?.jobCodeFieldMapping) {
            const mapping = this.element.gridPopup.jobCodeFieldMapping;
            const findFormData = rows[0];
            Object.keys(mapping).forEach(gridField => {
                const findFormField = mapping[gridField];
                if (findFormData[findFormField] !== undefined) {
                    this.gridKey[gridField] = findFormData[findFormField];
                }
            });
            // Update edited record index and set editing flags
            this.setEditingState();
        }
    }

    getFormattedDisplayValue(element: TipQaUiElement): string {
        if (element.elementType === 'tippopupsearchableinputwithdescription') {
            // Check if element is in edit mode
            if (element['isEditing']) {
                return element.dataSource[element.bindValue] || '';
            }

            // View mode - show formatted display
            const mainValue = element.dataSource[element.bindValue];
            const descValue = element.bindValue2 ? element.dataSource[element.bindValue2] : '';

            if (mainValue && descValue) {
                return `${mainValue} - ${descValue}`;
            }
            return mainValue || '';
        }
        return element.dataSource[element.bindValue] || '';
    }

    onFormattedValueChange(value: string, element: TipQaUiElement): void {
        if (element.elementType === 'tippopupsearchableinputwithdescription') {
            element.dataSource[element.bindValue] = value;
            // Clear description field when value is manually changed
            if (element.bindValue2) {
                element.dataSource[element.bindValue2] = '';
            }
            if (element.ngChangeEvent) {
                element.ngChangeEvent(new Event('change'), element);
            }
        }
    }

    onFormattedInputFocus(element: TipQaUiElement): void {
        if (element.elementType === 'tippopupsearchableinputwithdescription') {
            element['isEditing'] = true;
        }
    }

    onFormattedInputBlur(element: TipQaUiElement, event: any): void {
        if (element.elementType === 'tippopupsearchableinputwithdescription') {
            element['isEditing'] = false;
            if (element.ngBlurEvent) {
                element.ngBlurEvent(event, element);
            }
        }
    }

    setEditingState(): void {
        if (this.element.gridPopup) {
            this.element.gridPopup.editedRecordIndex = this.element.gridPopup.selectedIndex;
            this.element.gridPopup.gridDataEdited = true;
            this.element.gridPopup.saveDataDisable = false;
        }
    }

    trackById = (i: number, item: any) => item?.id ?? item;
    trackByIndex = (i: number) => i;
}
