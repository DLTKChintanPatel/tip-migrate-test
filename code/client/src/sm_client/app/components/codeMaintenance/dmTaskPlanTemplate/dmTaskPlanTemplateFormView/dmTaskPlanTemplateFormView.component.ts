import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import * as lodash from 'lodash';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX, MODULE_NAME } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { DmTaskPlanTemplateDomain } from '../dmTaskPlanTemplate.domain';
import { DmTaskPlanTemplateFormViewService } from './dmTaskPlanTemplateFormView.service';
import { isNullOrEmptyString, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { DmTaskCodeFindFormComponent, DmTaskCodeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/dmTaskCodeFindForm/dmTaskCodeFindForm.component';
import { GTaskPlanTemplateUpper } from 'src/sm_client/app/common/dataservice/domain/gTaskPlanTemplateUpper.model';
import { GTaskPlanTemplateUpperRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskPlanTemplateUpperRequestDTO.model';
import { GTaskPlanTemplateLowerListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskPlanTemplateLowerListResponseDTO.model';
import { GTaskPlanTemplateUpperResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskPlanTemplateUpperResponseDTO.model';
import { GTaskPlanTemplateLowerDetailsDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskPlanTemplateLowerDetailsDTO.model';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { dateToFrmtDateYyyyMmDd, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
import { DxRadioGroupModule } from 'devextreme-angular/ui/radio-group';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'dm-task-plan-template-form-view',
    templateUrl: './dmTaskPlanTemplateFormView.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceFormViewComponent,
        FormsModule,
        CommonModule,
        DxHtmlEditorModule,
        DxCheckBoxModule,
        DxTextBoxModule,
        GridComponent,
        TipAttachmentBarComponent,
        ReassigneeFindFormComponent,
        DmTaskCodeFindFormComponent,
        DxRadioGroupModule,
        TipAttributeDirectivesModule
    ]
})
export class DmTaskPlanTemplateFormView extends BaseComponentController implements OnInit, OnDestroy {
    dmTaskPlanTemplateFormViewService: DmTaskPlanTemplateFormViewService;
    angularDataService: AngularDataService;
    domain: DmTaskPlanTemplateDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    relationDataEdited: boolean;
    dmTaskPlanTemplateLowerGridConfig: TipGridConfig<GTaskPlanTemplateLowerDetailsDTO>;
    dmTaskPlanTemplateLowerGridHelper: GridHelper;
    selectedRelation: GTaskPlanTemplateLowerDetailsDTO;
    selectedRelationCopy: GTaskPlanTemplateLowerDetailsDTO;
    currentDmTaskPlanTemplateRelationGridData: GTaskPlanTemplateLowerDetailsDTO[];
    updatedDmTaskPlanTemplateRelationGridData: GTaskPlanTemplateLowerDetailsDTO[];
    dmTaskPlanTemplateRelationGridData: GTaskPlanTemplateLowerDetailsDTO[];
    relationNewRecord: boolean;
    selectedRelationIndex: number;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    dmTaskPlanTemplateLowerGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    dmTaskPlanTemplateLowerGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    templateTextUpdated: boolean;
    reassigneeFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    @ViewChild(ReassigneeFindFormComponent) set reassigneeFindFormInit(e: ReassigneeFindFormComponent) {
        this.reassigneeFindForm.componentSetter(e);
    };
    dmTaskCodeFindForm = new LazyLoadedChildHelper<DmTaskCodeFindFormComponent>();
    @ViewChild(DmTaskCodeFindFormComponent) set dmTaskCodeFindFormInit(e: DmTaskCodeFindFormComponent) {
        this.dmTaskCodeFindForm.componentSetter(e);
    };
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild("instructionAttachment") instructionAttachment: TipAttachmentBarComponent;
    @ViewChild("instructionHtmlEditor") instructionHtmlEditorComponent: DxHtmlEditorComponent;
    instructionAttachmentSettings: TipAttachmentSettings;
    memoText: string;
    record: GTaskPlanTemplateUpper;
    readOnly: boolean;
    gridDataSource: TipGridDataSource<GTaskPlanTemplateLowerDetailsDTO>;
    multiSelectFormViewFindForm: boolean;
    memoLoading: boolean;

    constructor(dmTaskPlanTemplateFormViewService: DmTaskPlanTemplateFormViewService, angularDataService: AngularDataService,
        dmTaskPlanTemplateDomain: DmTaskPlanTemplateDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("dmTaskPlanTemplateFormView", angularDataService, navigationService, dmTaskPlanTemplateDomain, tipSharedService, router);

        this.dmTaskPlanTemplateFormViewService = dmTaskPlanTemplateFormViewService;
        this.domain = dmTaskPlanTemplateDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.relationDataEdited = false;
        this.currentDmTaskPlanTemplateRelationGridData = [];
        this.dmTaskPlanTemplateRelationGridData = [];
        this.updatedDmTaskPlanTemplateRelationGridData = [];
        this.memoText = "";
        
        this.dmTaskPlanTemplateLowerGridContainer = GRID_CONTAINERS_GENERIC_NAMES.DM_TASK_TEMPLATE_LOWER_LIST_GRID_CONTAINER;
        this.dmTaskPlanTemplateLowerGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.DM_TASK_TEMPLATE_LOWER_LIST_GENERIC_NAME;
        this.relationNewRecord = false;
        this.selectedRelation = {};
        this.record = {};
        this.multiSelectFormViewFindForm = false;

        // Initialize objects to prevent undefined errors
        this.instructionAttachmentSettings = {
            isViewOnly: false,
            moduleType: "G",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: true,
            businessUnit: this.userData?.businessUnit || '',
            attachmentGrp: 0
        };
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain as any, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.recordChanged(this.domain.getCurrentSelectedRecord());
            this.fetchDmTaskPlanTemplateLowerDataFromDb()
                .then(() => {
                    this.setGridDataSource();
                    this.refreshDmTaskPlanTemplateGrid();
                    this.setMemoAndAttachment();
                });
        });

        this.subscribeToEventQueueService(this.domain as any, DOMAIN_EVENT_TYPES.CREATE_RECORD, () => {
            this.recordChanged(this.domain.getNewRecord(this.userData));
            this.currentDmTaskPlanTemplateRelationGridData = [];
            this.dmTaskPlanTemplateRelationGridData = [];
            this.selectedRelation = null;
            this.selectedRelationIndex = -1;
            this.setMemoAndAttachment();
        });

        this.subscribeToEventQueueService(this.domain as any, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            this.recordChanged(this.domain.getCurrentSelectedRecord());
            this.refreshDmTaskPlanTemplateGrid();
            this.setMemoAndAttachment();
        });

        this.subscribeToEventQueueService(this.domain as any, DOMAIN_EVENT_TYPES.SAVE_CHANGES, () => {
            this.saveData();
        });
        this.getAttachmentSettings();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.dmTaskPlanTemplateLowerGridHelper = new GridHelper(this.angularDataService, this.dmTaskPlanTemplateLowerGridContainer, 
                this.dmTaskPlanTemplateLowerGridGenericName, this.dataGrid.getGridInstance());
        this.setGridDataSource();
        this.loadGridConfigAndData();
        this.setMemoAndAttachment();
        this.setEditorConfig();
        this.templateTextUpdated = false;
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    if (!this.memoLoading) {
                        this.memoTextModified();
                    }
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        }
        setHtmlConfigToComponent(this.instructionHtmlEditorComponent, editorConfig);
    }

    memoTextModified() {
        this.templateTextUpdated = true;
        this.relationDataEdited = true;
    }

    setMemoAndAttachment() : void {
        this.getMemo();
        this.instructionAttachmentSettings = {
            ...this.instructionAttachmentSettings,
            isViewOnly:    this.readOnly || this.domain.currentSelectedRecord?.rstatus == 'I' || this.domain.isRecordEdited(),
            businessUnit:  lodash.get(this.selectedRelation, 'businessUnit', this.userData.businessUnit),
            attachmentGrp: lodash.get(this.selectedRelation, 'attachGrpTaskPlan', 0),
        };
    }

    getAttachmentSettings() {
        this.instructionAttachmentSettings = {
            isViewOnly:          this.readOnly || this.domain.currentSelectedRecord?.rstatus == 'I' || this.domain.isRecordEdited(),
            moduleType:          "G",
            canInsertAttachment: true,
            maxAttachmentSize:   0,
            allowProprietary:    false,
            canShowProprietary:  true,
            businessUnit:        lodash.get(this.selectedRelation, 'businessUnit', this.userData.businessUnit),
            attachmentGrp:       lodash.get(this.selectedRelation, 'attachGrpTaskPlan', 0),
            viewingDoc:          false
        };
        this.setupAttachBars(this.instructionAttachmentSettings);
    }

    getMemo(append: boolean = false) {
        if (this.selectedRelation?.taskPlanMtsn && this.selectedRelation?.taskPlanMtsn > 0) {
            let params: MemoRequestDTO = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         this.selectedRelation.taskPlanMtsn,
                "businessUnit": this.selectedRelation.businessUnit,
            };
            this.dmTaskPlanTemplateFormViewService.getMemo( params )
                .subscribe( data => {
                    if ( data.message ) {
                        let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.setCommentsElement(append ? this.memoText + '<br/>' + data?.memoHtml : data?.memoHtml);
                    }
                });
        } else {
            this.setCommentsElement(append ? this.memoText : "");
        }
    }

    setCommentsElement(memoHtml: string) {
        this.memoLoading = true;
        this.memoText = memoHtml ?? "";
        // Force dx-html-editor (Quill) to render the new memo on task selection change.
        // [(value)] alone does not reliably push the value into Quill's blot tree after
        // the editor has been mounted, so the previous task's text would otherwise stick.
        this.instructionHtmlEditorComponent?.instance?.option('value', this.memoText);
        setTimeout(() => {
            this.memoLoading = false;
        }, 100);
    }

    setGridDataSource() {
        this.gridDataSource  = new TipGridDataSource(
            this.getOriginalGridData.bind(this),
            this.getCurrentGridResults.bind(this),
            this.getCurrentSelectedRecord.bind(this),
            this.getCurrentRecordIndex.bind(this),
            this.setCurrentGridResults.bind(this),
            this.setCurrentSelectedRecord.bind(this),
            this.setCurrentRecordIndex.bind(this)
        );
    }

    getOriginalGridData(): GTaskPlanTemplateLowerDetailsDTO[] {
        return this.dmTaskPlanTemplateRelationGridData;
    }
    getCurrentGridResults(): GTaskPlanTemplateLowerDetailsDTO[] {
        return this.currentDmTaskPlanTemplateRelationGridData;
    }
    getCurrentSelectedRecord(): GTaskPlanTemplateLowerDetailsDTO {
        return this.selectedRelation;
    }
    getCurrentRecordIndex(): number {
        return this.selectedRelationIndex;
    }
    setCurrentGridResults(gridData: GTaskPlanTemplateLowerDetailsDTO[]) {
        this.currentDmTaskPlanTemplateRelationGridData = gridData;
    }
    setCurrentSelectedRecord(record: GTaskPlanTemplateLowerDetailsDTO) {
        this.selectedRelation = record;
    }
    setCurrentRecordIndex(index: number) {
        this.selectedRelationIndex = index;
    }

    loadGridConfigAndData () {
        this.dmTaskPlanTemplateLowerGridConfig = this.getListGridConfigs();
        this.loadDmTaskPlanTemplateData();
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.dmTaskPlanTemplateLowerGridContainer);
        gridConfig.columns = this.dmTaskPlanTemplateFormViewService.getListGridColumns(this.lang(), this.readOnly);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.readOnly,
        };
        gridConfig.scrolling = {
            "mode":            "standard",
            "showScrollbar":   "always",
            "useNative":       false,
            "scrollByContent": true,
            "scrollByThumb":   true
        };
        gridConfig.onContentReady = (e) => {
            let keys = e.component.getSelectedRowKeys();
            let lastSelectedRow = this.selectedRelation;
            if (!this.currentDmTaskPlanTemplateRelationGridData || this.currentDmTaskPlanTemplateRelationGridData.length == 0) {
                this.selectedRelation = null;
                this.selectedRelationIndex = -1;
            } else if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                this.setRelationRecord(this.currentDmTaskPlanTemplateRelationGridData[0]);
                e.component.selectRows([this.selectedRelation], false);
            } else if (lastSelectedRow && !lodash.isEqual(lastSelectedRow, this.selectedRelation)) {
                this.setRelationRecord(lastSelectedRow);
                e.component.selectRows([this.selectedRelation], false);
            }
            this.gridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.setRelationRecord.bind(this)
            });
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!this.relationDataEdited) {
                    this.setRelationRecord(e.data);
                }
                e.component.selectRows([this.selectedRelation], false);
            }
        };
        gridConfig.onCellClick = (e) => {
            if (!this.relationDataEdited) {
                if (!lodash.isEqual(e.data, this.selectedRelation)) {
                    this.setRelationRecord(e.data);
                }
                this.selectedRelationCopy = lodash.cloneDeep(e.data);
                e.component.selectRows([this.selectedRelation], false);
            }
        };
        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            if (this.relationDataEdited && !lodash.isEqual(e.data, this.selectedRelation)) {
                e.cancel = true;
            } else {
                e.component.selectRows([this.selectedRelation], false);
            }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onEditorPreparing', e );
            if (e.dataField == "taskSequence") {
                e.editorOptions.onValueChanged = (args) => {
                    e.row.data.taskSequence = args.value;
                    this.relationDataEdited = true;
                    this.dataGrid.getGridInstance().refresh();
                };
            }
        };
        gridConfig.stateStoring = this.dmTaskPlanTemplateLowerGridHelper.initGridStateStoring(this.domain.lowerGridSettings);
        gridConfig.toolbar = this.dmTaskPlanTemplateLowerGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    descriptionChanged() {
        this.codeMaintenanceFormViewComponent.valueChanged();
        this.instructionAttachmentSettings = {
            ...this.instructionAttachmentSettings,
            isViewOnly: this.readOnly || this.domain.currentSelectedRecord?.rstatus == 'I' || this.domain.isRecordEdited(),
        };
    }

    updateTrailingRows(lastSequence: number, trailingSequence: number) {
        this.updatedDmTaskPlanTemplateRelationGridData = [];
        for (let dataIndex = 0; dataIndex < this.currentDmTaskPlanTemplateRelationGridData.length; dataIndex++) {
            if (this.currentDmTaskPlanTemplateRelationGridData[dataIndex].taskSequence > lastSequence) {
                let currentTaskPlan = lodash.cloneDeep(this.currentDmTaskPlanTemplateRelationGridData[dataIndex]);
                currentTaskPlan.taskSequence = ++trailingSequence;
                currentTaskPlan.isUpdating = "T";
                this.updatedDmTaskPlanTemplateRelationGridData.push(currentTaskPlan);
            }
        }
    }

    addRelation() {
        let row = this.dataGrid.getGridInstance().getSelectedRowsData();
        let lastSequence = 0;
        if (row[0]) {
            lastSequence = row[0].taskSequence;
            let trailingSequence = lastSequence + 1;
            this.updateTrailingRows(lastSequence, trailingSequence);
        }
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params: GTaskPlanTemplateLowerDetailsDTO = {
            "templateULSN": this.domain.currentSelectedRecord.templateULSN,
            "businessUnit": this.userData.businessUnit,
            "taskSequence": lastSequence + 1,
        };
        this.currentDmTaskPlanTemplateRelationGridData.push(params);
        this.dmTaskPlanTemplateRelationGridData.push(params);
        this.selectedRelation = params;
        this.selectedRelationIndex = this.currentDmTaskPlanTemplateRelationGridData.length - 1;
        this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        this.dataGrid.getGridInstance().refresh();
        this.setMemoAndAttachment();
    }

    deleteRelationConfirm() {
        this.messageDialogBoxService.show(this.lang().DELETE_RECORD_CONFIRM, MESSAGE_DIALOG_BOX.YESNO)
            .then(res => {
                if (res == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteRelation();
                }
            });
    }

    deleteRelation() {
        let params: GTaskPlanTemplateLowerListResponseDTO = {
            "lowerTemplateList": [ this.selectedRelation ],
            "isDeleting":        true,
            "businessUnit":      this.userData.businessUnit
        };
        this.dmTaskPlanTemplateFormViewService.saveOrUpdateOrDeleteGTaskPlanTemplateLowerList(params).subscribe(data => {
            if (data.message && data.messageType != 'INFO') {
                let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.dmTaskPlanTemplateRelationList = lodash.get(data, 'lowerTemplateList', []);
                this.dmTaskPlanTemplateRelationGridData = lodash.cloneDeep(this.domain.dmTaskPlanTemplateRelationList);
                this.currentDmTaskPlanTemplateRelationGridData = lodash.cloneDeep(this.domain.dmTaskPlanTemplateRelationList);
                this.setRecordAndRefresh();
            }
        });
    }

    setRecordAndRefresh() {
        if (this.currentDmTaskPlanTemplateRelationGridData && this.currentDmTaskPlanTemplateRelationGridData.length > 0) {
            if (this.selectedRelationIndex < this.currentDmTaskPlanTemplateRelationGridData.length) {
                this.setRelationRecord(this.currentDmTaskPlanTemplateRelationGridData[this.selectedRelationIndex]);
            } else if (this.selectedRelationIndex > 0) {
                this.setRelationRecord(this.currentDmTaskPlanTemplateRelationGridData[--this.selectedRelationIndex]);
            } else {
                this.setRelationRecord(this.currentDmTaskPlanTemplateRelationGridData[0]);
            }
            this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        } else {
            this.selectedRelation = {};
        }
        this.dataGrid.getGridInstance().refresh();
    }

    saveRelation(isResequencing: boolean = false) {
        let param: GTaskPlanTemplateLowerDetailsDTO = {
            ...this.selectedRelation,
        };
        this.saveDmTaskPlanTemplateLower(isResequencing ? [] : [param]);
    }

    prepareSaveRequestParams(recordsToSave: GTaskPlanTemplateLowerDetailsDTO[]) {
        let params: GTaskPlanTemplateLowerListResponseDTO = {
            lowerTemplateList:      [ ...this.updatedDmTaskPlanTemplateRelationGridData ],
            isNew:                  this.relationNewRecord,
            businessUnit:           this.userData.businessUnit,
            appliesTo:              this.domain.fromModule,
            templateTextUpdated:    this.templateTextUpdated,
            templateText:           this.memoText,
            multipleInsert:         this.multiSelectFormViewFindForm,
        }
        this.updatedDmTaskPlanTemplateRelationGridData = [];
        let valid = true;
        let warningMessage = "";
        for (var i = 0; i < recordsToSave.length; i++) {
            if (recordsToSave[i].taskCode) {
                recordsToSave[i].templateULSN = this.record.templateULSN;
                let loginIdRelation: GTaskPlanTemplateLowerDetailsDTO = {
                    ...recordsToSave[i]
                };
                params.lowerTemplateList.push(loginIdRelation);
            } else {
                warningMessage = this.getVariMessage(this.lang().INVALID_TASK_CODE);
                valid = false;
                break;
            }
        }

        if (!valid) {
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            if (this.relationNewRecord) {
                this.setParamOnError();
            } else {
                this.multiSelectFormViewFindForm = false;
                this.updatedDmTaskPlanTemplateRelationGridData = [];
            }
        }
        return {
            valid: valid,
            params: params,
        }
    }

    saveDmTaskPlanTemplateLower(recordsToSave: GTaskPlanTemplateLowerDetailsDTO[]) {
        let requestParams = this.prepareSaveRequestParams(recordsToSave);
        let params: GTaskPlanTemplateLowerListResponseDTO = requestParams.params;
        let valid = requestParams.valid;
        if (valid) {
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit;
            TipAttachmentBarComponent.saveAttachmentBars([this.instructionAttachment])
                .then(() => {
                    this.dmTaskPlanTemplateFormViewService.saveOrUpdateOrDeleteGTaskPlanTemplateLowerList(params).subscribe(data => {
                        if (data.message) {
                            let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);                    
                            if (!this.multiSelectFormViewFindForm) {
                                this.setParamOnError();
                            }
                        } else {
                            this.updateDmWhereUsedList(data.lowerTemplateList);
                            this.loadData(lodash.get(data, 'lowerTemplateList', []));
                            this.setMemoAndAttachment();
                            this.updatedDmTaskPlanTemplateRelationGridData = [];
                            this.relationDataEdited = false;
                            this.relationNewRecord = false;
                            this.templateTextUpdated = false;
                            this.multiSelectFormViewFindForm = false;
                        }
                    });
                });
        }
    }

    fetchDmTaskPlanTemplateLowerDataFromDb(): Promise<boolean> {
        if (objectIsEmpty(this.domain.currentSelectedRecord)) {
            this.domain.dmTaskPlanTemplateRelationList = [];
            return Promise.resolve(false);
        } else {
            let params: GTaskPlanTemplateUpperRequestDTO = {
                "templateULSN": this.record.templateULSN,
                "businessUnit": this.record.businessUnit,
                "queryLbu":     this.domain.queryData.usingChildren
            };
            return firstValueFrom(this.dmTaskPlanTemplateFormViewService.getGTaskPlanTemplateLowerList(params))
                .then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            return false;
                        });
                    } else {                        
                        this.loadData(lodash.get(data, 'lowerTemplateList', []));
                        return true;
                    }
                });
        }
    }

    loadData(relationDataList: GTaskPlanTemplateLowerDetailsDTO[]) {
        this.domain.dmTaskPlanTemplateRelationList = relationDataList;
        this.domain.dmTaskPlanTemplateRelationList.sort((a, b) => a.taskSequence - b.taskSequence);
        this.currentDmTaskPlanTemplateRelationGridData = lodash.cloneDeep(this.domain.dmTaskPlanTemplateRelationList);
        this.dmTaskPlanTemplateRelationGridData = lodash.cloneDeep(this.domain.dmTaskPlanTemplateRelationList);
        if (this.selectedRelation) {
            this.selectedRelation = this.currentDmTaskPlanTemplateRelationGridData.filter((item) => item.templateLLSN == this.selectedRelation.templateLLSN)[0];
            this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        }
        this.dataGrid.getGridInstance().refresh();
    }

    rowCancelChanges() {
        TipAttachmentBarComponent.cancelAttachmentBars([this.instructionAttachment])
            .then(() => {
                this.selectedRelationIndex = this.dmTaskPlanTemplateRelationGridData.findIndex(item => item.templateLLSN == this.selectedRelation.templateLLSN);
                if (this.relationNewRecord) {
                    this.currentDmTaskPlanTemplateRelationGridData.splice(this.currentDmTaskPlanTemplateRelationGridData.length-1, 1);
                    this.dmTaskPlanTemplateRelationGridData.splice(this.selectedRelationIndex, 1);
                    if (this.currentDmTaskPlanTemplateRelationGridData.length > 0) {
                        if (this.selectedRelationIndex == 0) {
                            this.setRelationRecord(this.currentDmTaskPlanTemplateRelationGridData[this.selectedRelationIndex]);
                        } else {
                            this.selectedRelationIndex = this.currentDmTaskPlanTemplateRelationGridData.length-1;
                            this.setRelationRecord(this.currentDmTaskPlanTemplateRelationGridData[this.selectedRelationIndex]);
                        }
                        this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
                    }
                } else {
                    this.selectedRelation = lodash.cloneDeep(this.selectedRelationCopy);
                    this.dmTaskPlanTemplateRelationGridData[this.selectedRelationIndex] = lodash.cloneDeep(this.selectedRelation);
                    this.setRelationRecord(this.selectedRelation);
                }
                this.relationDataEdited = false;
                this.relationNewRecord = false;
                this.setMemoAndAttachment();
                this.dataGrid.getGridInstance().refresh();
            });
        
    }

    setParamOnError() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }

    disabledCreateRelation() {
        return !this.domain.currentSelectedRecord || this.relationDataEdited || this.domain.isViewOnly() || this.domain.isRecordEdited() || this.readOnly
            || (this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit && this.userData.businessUnit == this.userData.masterBusinessUnit);
    }

    disabledDeleteRelation() {
        return !this.domain.currentSelectedRecord || this.relationDataEdited  || this.domain.isViewOnly() || this.domain.isRecordEdited() || this.readOnly
            || !this.currentDmTaskPlanTemplateRelationGridData || this.currentDmTaskPlanTemplateRelationGridData.length == 0 || (this.selectedRelation && this.userData.businessUnit != this.selectedRelation.businessUnit);
    }

    disableSaveRelation() {
        return !this.relationDataEdited || this.domain.isViewOnly() || this.domain.isRecordEdited() || this.readOnly;
    }

    prevRecord() {
        this.selectedRelationIndex--;
        this.setRelationRecord(this.currentDmTaskPlanTemplateRelationGridData[this.selectedRelationIndex]);
        this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
    }

    nextRecord() {
        this.selectedRelationIndex++;
        this.setRelationRecord(this.currentDmTaskPlanTemplateRelationGridData[this.selectedRelationIndex]);
        this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
    }

    firstRecord() {
        this.selectedRelationIndex = 0;
        this.setRelationRecord(this.currentDmTaskPlanTemplateRelationGridData[this.selectedRelationIndex]);
        this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
    }

    lastRecord() {
        this.selectedRelationIndex = this.currentDmTaskPlanTemplateRelationGridData.length - 1;
        this.setRelationRecord(this.currentDmTaskPlanTemplateRelationGridData[this.selectedRelationIndex]);
        this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
    }

    allowPrev() {
        return !this.domain.isRecordEdited() && this.domain.getCurrentSelectedRecord() && !this.relationDataEdited && !this.domain.isRecordEdited() &&
            this.currentDmTaskPlanTemplateRelationGridData && this.selectedRelationIndex > 0;
    }

    allowNext() {
        return !this.relationDataEdited && !this.domain.isRecordEdited() && this.domain.getCurrentSelectedRecord() && !this.domain.isRecordEdited() &&
            this.currentDmTaskPlanTemplateRelationGridData && this.selectedRelationIndex < this.currentDmTaskPlanTemplateRelationGridData.length - 1;
    }

    setRelationRecord(record: GTaskPlanTemplateLowerDetailsDTO) {
        if (record) {
            this.selectedRelation = record;
            this.selectedRelationIndex = this.currentDmTaskPlanTemplateRelationGridData ? this.currentDmTaskPlanTemplateRelationGridData.findIndex(item => item.templateLLSN == record.templateLLSN) : -1;
            this.setMemoAndAttachment();
        }
    }

    instructionAttachmentSaveEvent(event) {
        this.selectedRelation.attachGrpTaskPlan = event;
        this.relationDataEdited = true;
    }

    loadDmTaskPlanTemplateData() {
        this.fetchDmTaskPlanTemplateLowerDataFromDb().then(success => {
            if (success) {
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
            }
        });
    }

    refreshDmTaskPlanTemplateGrid() {
        if (this.domain.dmTaskPlanTemplateRelationList?.length <= 0) {
            this.loadDmTaskPlanTemplateData();
        } else {
            this.dmTaskPlanTemplateRelationGridData = lodash.cloneDeep(this.domain.dmTaskPlanTemplateRelationList);
            this.currentDmTaskPlanTemplateRelationGridData = lodash.cloneDeep(this.dmTaskPlanTemplateRelationGridData);
            if (this.currentDmTaskPlanTemplateRelationGridData && this.currentDmTaskPlanTemplateRelationGridData.length > 0) {
                this.setRelationRecord(this.currentDmTaskPlanTemplateRelationGridData[0]);
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
            }
        }
        this.relationDataEdited = false;
    }

    isResequenceReadOnly() {
        return this.readOnly || this.domain.dmTaskPlanTemplateRelationList.length <= 0 || this.domain.isRecordEdited();
    }

    clickResequence() {
        let warningMessage = this.getVariMessage(this.lang().YOU_ARE_ABOUT_TO_RESEQUENCE_TASK_PLAN_DO_YOU_WISH_TO_CONTINUE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.resequence();
            }
        });
    }

    resequence() {
        let unSortedList = lodash.cloneDeep(this.currentDmTaskPlanTemplateRelationGridData);
        let sortedList = unSortedList.sort((a, b) => a.taskSequence - b.taskSequence);
        this.updatedDmTaskPlanTemplateRelationGridData = [];
        for (let i = 0; i < sortedList.length; i++) {
            sortedList[i].taskSequence = i + 1;
            if (!this.relationNewRecord) {
                sortedList[i].isUpdating = "T";
                this.updatedDmTaskPlanTemplateRelationGridData.push(sortedList[i]);
            }
        }
        this.currentDmTaskPlanTemplateRelationGridData = lodash.cloneDeep(sortedList);
        this.saveRelation(true);
    }

    replaceOrAppendText(append: boolean) {
        this.getMemo(append);
        setTimeout(() => {
            hideModal('#dmWarningMemo');
            this.dataGrid.getGridInstance().refresh();
        }, 100);
    }

    onTaskCodeValueChanged(e: ValueChangedEvent) {
		this.selectedRelation.taskCode = e.value.toUpperCase();
        this.relationDataEdited = true;
	}

    openTaskCodeFindForm(index?: number) {
        let formViewGridkey = index!=undefined ? this.dataGrid.getGridInstance().getKeyByRowIndex(index) : {};
        if(!this.relationDataEdited || lodash.isEqual(formViewGridkey, this.selectedRelation)) {
            this.multiSelectFormViewFindForm = true;
            if (index != undefined) {
                if (!this.relationDataEdited) {
                    this.setRelationRecord(formViewGridkey);
                } else if (!lodash.isEqual(formViewGridkey, this.selectedRelation)) {
                    this.multiSelectFormViewFindForm = false;
                    return;
                }
                this.multiSelectFormViewFindForm = false;
            }
            this.dmTaskCodeFindForm.loadComponent()
                .then( component => {
                    component.showFindForm(this.domain.fromModule, this.multiSelectFormViewFindForm);
                });
        }
    }

    dmTaskCodeGridClickOK(rows: DmTaskCodeFindFormEvent) {
        if (this.multiSelectFormViewFindForm && this.isValidForMultipleInsert(rows)) {
            rows.forEach(item => {
                item.dateModified = dateToFrmtDateYyyyMmDd(frmtDateToDate(item.dateModified));
                item.taskCompletion = item.taskPlanCompletion;
                item.businessUnit =  this.userData.businessUnit;
            });
            let selectedRow = this.dataGrid.getGridInstance().getSelectedRowsData();
            let lastSequence = selectedRow && selectedRow.length > 0 ? selectedRow[0].taskSequence : this.currentDmTaskPlanTemplateRelationGridData.length;
            if (rows && rows.length > 0) {
                let trailingSequence = lastSequence + rows.length;
                this.updateTrailingRows(lastSequence, trailingSequence);
            }
            rows.forEach(item => {
                item.taskSequence = ++lastSequence;
            });
            this.saveDmTaskPlanTemplateLower(rows);
        } else {
            this.selectedRelation.taskCode = rows[0].taskCode;
            this.selectedRelation.taskDesc = rows[0].taskDesc;
            this.selectedRelation.header = rows[0].header;
            this.selectedRelation.taskCompletion = rows[0].taskPlanCompletion;
            this.selectedRelation.taskPlanMtsn = rows[0].taskPlanMtsn;
            this.selectedRelation.attachGrpTaskPlan = rows[0].attachGrpTaskPlan;
            this.selectedRelation.businessUnit = this.userData.businessUnit;
            this.relationDataEdited = true;
            if (this.memoText != undefined && !isNullOrEmpty(this.memoText)) {
                showModal('#dmWarningMemo');
            } else {
                this.replaceOrAppendText(false);
            }
        }
    }

    onAssignToValueChanged(e: ValueChangedEvent) {
		this.selectedRelation.assignTo = e.value;
        this.relationDataEdited = true;
	}

    openAssignToFindForm(index?: number) {
        let formViewGridkey = index!=undefined ? this.dataGrid.getGridInstance().getKeyByRowIndex(index) : {};
        if (formViewGridkey.header == 'T' && this.domain.fromModule == 'APQ') {
            return;
        }
        if(!this.relationDataEdited || lodash.isEqual(formViewGridkey, this.selectedRelation)) {
            if (!this.relationDataEdited) {
                this.setRelationRecord(formViewGridkey);
            } else if (!lodash.isEqual(formViewGridkey, this.selectedRelation)) {
                return;
            }
            this.reassigneeFindForm.loadComponent()
                .then( component => {
                    component.openReassignModal(false);
                });
        }
    }

    approvalGroupFindFormGridClickOK(newWhoResp: string) {
        if(newWhoResp) {
            this.selectedRelation.assignTo = newWhoResp;
            this.relationDataEdited = true;
            this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        }
    }

    checkBoxToggled(): void {
        this.codeMaintenanceFormViewComponent.valueChanged();
        this.instructionAttachmentSettings = {
            ...this.instructionAttachmentSettings,
            isViewOnly: this.readOnly || this.domain.currentSelectedRecord?.rstatus == 'I' || this.domain.isRecordEdited(),
        };
    }

    validationCheck() {
        if (!this.record.templateName || !this.record.templateName.trim()) {
            this.messageDialogBoxService.show(this.lang().INVALID_TASK_PLAN_TEMPLATE, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus('templateName');
            });
            return true;
        }
        if ((this.domain.fromModule === MODULE_NAME.APQ && this.record.appliesToAPQ !== "T") || 
            (this.domain.fromModule === MODULE_NAME.CM && this.record.appliesToCM !== "T") ||
            (this.domain.fromModule === MODULE_NAME.DM && this.record.appliesToDM !== "T")) {
            let message = this.getVariMessage("PLEASE_SELECT_APPLIES_TO_MODULE").replace("%1%", this.domain.fromModule);
            this.showMessageBox(message, MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    saveData() {
        if (!this.validationCheck()) {
            let params: GTaskPlanTemplateUpperResponseDTO = {
                "taskTemplate": {
                    ...this.record,
                    "appliesToDM":  this.record.appliesToDM,
                    "appliesToAPQ": this.record.appliesToAPQ,
                    "appliesToCM":  this.record.appliesToCM,
                    "rstatus":      this.domain.isNewRecord() ? 'A' : this.record.rstatus
                },
                "isNew":        this.domain.isNewRecord(),
                "businessUnit": this.userData.businessUnit,
                "isReactivating": false
            };

            if(isNullOrEmptyString(params.taskTemplate.templateName)) {
                let warningMessage = this.lang().PLEASE_ENTER_VALID_TASK_PLAN_TEMP;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
            
            this.dmTaskPlanTemplateFormViewService.saveOrUpdateGTaskPlanTemplateUpper(params)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('saveUpdateDmTaskPlanTemplate: ', data);
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        this.codeMaintenanceFormViewComponent.updateRecordInGrid(data.taskTemplate, this.filterBy.bind(this));
                        this.codeMaintenanceFormViewComponent.changeRecordTo(data.taskTemplate);
                        this.domain.clearFlags();
                    }
                });
        }
    }

    showWarningMessage(message) {
        message = this.getVariMessage(message);
        message = message.replace("%1%", this.lang().TASK_PLAN_TEMPLATE);
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
    }
    
    filterBy(record: GTaskPlanTemplateUpper, item: GTaskPlanTemplateUpper) {
        return item.templateULSN == record.templateULSN;
    }
    
    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if ((this.relationDataEdited || this.domain.isRecordEdited()) && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    recordChanged(record: GTaskPlanTemplateUpper) {
        this.record = record ? lodash.cloneDeep(record) : {};
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord()) ||
            (!objectIsEmpty(record) && (record.businessUnit != this.userData.businessUnit|| record.rstatus == 'I'));
    }

    isValidForMultipleInsert(relationList) {
        if (relationList.length == 0) {
            return false;
        }

        // let exist = relationList.some(item => this.gridListData.some(item2 => item2.taskCode == item.taskCode));
        // if (exist) {
        //     let warningMessage = this.lang().A_DUPLICATE_RECORD_ALREADY_EXISTS_IN_THE_DATABASE_PLEASE_REENTER;
        //     this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        //     return false;
        // }

        return true;
    }

    updateDmWhereUsedList(savedData: GTaskPlanTemplateLowerDetailsDTO[]): void {
        const instructionSettings = this.instructionAttachment.settings();
        this.instructionAttachmentSettings = {
            ...instructionSettings,
            dmWhereUsedDTOList: []
        };
        if (this.record.appliesToAPQ === "T") {
            this.addToDmWhereUsedDTOList(savedData, MODULE_NAME.APQ);
        }
        if (this.record.appliesToCM === "T") {
            this.addToDmWhereUsedDTOList(savedData, MODULE_NAME.CM);
        }
        if (this.record.appliesToDM === "T") {
            this.addToDmWhereUsedDTOList(savedData, MODULE_NAME.DM);
        }

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.instructionAttachmentSettings],
            this.instructionAttachment.attachmentService,
            this.instructionAttachment.lang()
        );
    }

    addToDmWhereUsedDTOList(savedData: GTaskPlanTemplateLowerDetailsDTO[], whereUsedModule: string): void {
        for (let savedRow of savedData) {
            let prevRow = this.domain.dmTaskPlanTemplateRelationList?.find(row => row.templateLLSN == savedRow.templateLLSN);
            if (!prevRow || savedRow.attachGrpTaskPlan != prevRow.attachGrpTaskPlan) {
                this.instructionAttachmentSettings.dmWhereUsedDTOList.push({
                    prevAttachGrp:   prevRow ? prevRow.attachGrpTaskPlan : 0,
                    attachmentGrp:   savedRow.attachGrpTaskPlan ?? 0,
                    moduleType:      this.instructionAttachmentSettings.moduleType,
                    whereUsedModule: whereUsedModule,
                    businessUnit:    this.instructionAttachmentSettings.businessUnit,
                    critTaskSerial:  savedRow.taskCode,
                    attachBarName:   "Task Instructions",
                });
            }
        };
    }
}
