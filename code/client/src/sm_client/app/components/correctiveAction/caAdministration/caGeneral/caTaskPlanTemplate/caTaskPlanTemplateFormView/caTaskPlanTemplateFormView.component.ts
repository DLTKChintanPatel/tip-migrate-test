import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/tipReassigneeFindForm/tipReassigneeFindForm.component';import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { CaTaskPlanTemplateDomain } from '../caTaskPlanTemplate.domain';
import { CaTaskPlanTemplateFormViewService } from './caTaskPlanTemplateFormView.service';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { CaTaskPlanTemplateUpper } from 'src/sm_client/app/common/dataservice/domain/CaTaskPlanTemplateUpper.model';
import { CaTaskPlanCaCodeTemplateSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/CaTaskPlanCaCodeTemplateSaveRequestDTO.model';
import { CaTaskPlanTemplateLowerDTO } from 'src/sm_client/app/common/dataservice/dto/CaTaskPlanTemplateLowerDTO.model';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { CaCodeFindFormComponent, CaCodeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/caCodeFindForm/caCodeFindForm.component';
import { SaveCaTaskPlanTemplateUpperDTO } from 'src/sm_client/app/common/dataservice/dto/saveCaTaskPlanTemplateUpperDTO.model';
import { CaTaskPlanTemplateNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caTaskPlanTemplateNameRequestDTO.model';
import { CaTaskPlanCaCodeTemplateDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caTaskPlanCaCodeTemplateDeleteRequestDTO.model';
import { AssigneeRecordDataDTO } from 'src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model';
import { dateToFrmtDate, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { DmWhereUsedRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmWhereUsedRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
@Component({
    selector: 'ca-task-plan-template-form-view',
    templateUrl: './caTaskPlanTemplateFormView.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceFormViewComponent,
    FormsModule,
    CommonModule,
        TipReassigneeFindFormComponent,        DxHtmlEditorModule,    DxTextBoxModule,
    CodeMaintenanceFormViewComponent,
    GridComponent,
    TipAttachmentBarComponent,
    ReassigneeFindFormComponent,
    CaCodeFindFormComponent
  ],
    
})
export class CaTaskPlanTemplateFormView extends BaseComponentController implements OnInit, OnDestroy {
    caTaskPlanTemplateFormViewService: CaTaskPlanTemplateFormViewService;
    angularDataService: AngularDataService;
    domain: CaTaskPlanTemplateDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    relationDataEdited: boolean;
    caTaskPlanTemplateLowerGridConfig: TipGridConfig<CaTaskPlanTemplateLowerDTO>;
    caTaskPlanTemplateLowerGridHelper: GridHelper;
    selectedRelation: CaTaskPlanTemplateLowerDTO;
    selectedRelationCopy: CaTaskPlanTemplateLowerDTO;
    currentCaTaskPlanTemplateRelationGridData: CaTaskPlanTemplateLowerDTO[];
    updatedCaTaskPlanTemplateRelationGridData: CaTaskPlanTemplateLowerDTO[];
    caTaskPlanTemplateRelationGridData: CaTaskPlanTemplateLowerDTO[];
    relationNewRecord: boolean;
    selectedRelationIndex: number;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    caTaskPlanTemplateLowerGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    caTaskPlanTemplateLowerGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    templateTextUpdated: boolean;
    reassigneeFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    disabledDeleteRelationBtn: boolean = false;
    @ViewChild(ReassigneeFindFormComponent) set reassigneeFindFormInit(e: ReassigneeFindFormComponent) {
        this.reassigneeFindForm.componentSetter(e);
    };
    caCodeFindForm = new LazyLoadedChildHelper<CaCodeFindFormComponent>();
    @ViewChild(CaCodeFindFormComponent) set caCodeFindFormInit(e: CaCodeFindFormComponent) {
        this.caCodeFindForm.componentSetter(e);
    };
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild("caCodeAttachment") caCodeAttachment: TipAttachmentBarComponent;
    @ViewChild("caTaskCodeHtmlEditor") caCodeHtmlEditorComponent: DxHtmlEditorComponent;
    caCodeAttachmentSettings: TipAttachmentSettings;
    memoText: string;
    record: CaTaskPlanTemplateUpper;
    readOnly: boolean;
    gridDataSource: TipGridDataSource<CaTaskPlanTemplateLowerDTO>;
    multiSelectFormViewFindForm: boolean;
    memoLoading: boolean;

    constructor(caTaskPlanTemplateFormViewService: CaTaskPlanTemplateFormViewService, angularDataService: AngularDataService,
        caTaskPlanTemplateDomain: CaTaskPlanTemplateDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("caTaskPlanTemplateFormView", angularDataService, navigationService, caTaskPlanTemplateDomain, tipSharedService);

        this.caTaskPlanTemplateFormViewService = caTaskPlanTemplateFormViewService;
        this.domain = caTaskPlanTemplateDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.relationDataEdited = false;
        this.currentCaTaskPlanTemplateRelationGridData = [];
        this.caTaskPlanTemplateRelationGridData = [];
        this.updatedCaTaskPlanTemplateRelationGridData = [];
        this.memoText = "";
        
        this.caTaskPlanTemplateLowerGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CA_TASK_TEMPLATE_LOWER_LIST_GRID_CONTAINER;
        this.caTaskPlanTemplateLowerGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CA_TASK_TEMPLATE_LOWER_LIST_GENERIC_NAME;
        this.relationNewRecord = false;
        this.selectedRelation = null;
        this.record = {};
        this.multiSelectFormViewFindForm = false;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain as any, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.recordChanged(this.domain.getCurrentSelectedRecord());
            this.fetchCaTaskPlanTemplateLowerDataFromDb()
                .then(() => {
                    this.setGridDataSource();
                    this.refreshCaTaskPlanTemplateGrid();
                    this.setMemoAndAttachment();
                });
        });

        this.subscribeToEventQueueService(this.domain as any, DOMAIN_EVENT_TYPES.CREATE_RECORD, () => {
            this.recordChanged(this.domain.getNewRecord(this.userData));
            this.currentCaTaskPlanTemplateRelationGridData = [];
            this.caTaskPlanTemplateRelationGridData = [];
            this.gridDataSource.refreshMapSource();
            this.selectedRelation = null;
            this.selectedRelationIndex = -1;
            this.setMemoAndAttachment();
        });

        this.subscribeToEventQueueService(this.domain as any, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            this.recordChanged(this.domain.getCurrentSelectedRecord());
            this.refreshCaTaskPlanTemplateGrid();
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
        this.caTaskPlanTemplateLowerGridHelper = new GridHelper(this.angularDataService, this.caTaskPlanTemplateLowerGridContainer, 
                this.caTaskPlanTemplateLowerGridGenericName, this.dataGrid.getGridInstance());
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
        setHtmlConfigToComponent(this.caCodeHtmlEditorComponent, editorConfig);
    }

    memoTextModified() {
        this.templateTextUpdated = true;
        this.relationDataEdited = true;
    }

    setMemoAndAttachment() : void {
        this.caCodeAttachmentSettings.isViewOnly = this.readOnly || this.domain.isRecordEdited() || (this.selectedRelation == null) || (this.selectedRelation == undefined);
        this.caCodeAttachmentSettings.businessUnit = lodash.get(this.selectedRelation, 'businessUnit', '');
        this.caCodeAttachmentSettings.attachmentGrp = lodash.get(this.selectedRelation, 'attachGrpTaskPlan', 0);
        this.memoText = lodash.get(this.selectedRelation, 'memoText', '');
    }

    getAttachmentSettings() {
        this.caCodeAttachmentSettings = {
            isViewOnly:          this.readOnly || this.domain.isRecordEdited(),
            moduleType:          "G",
            canInsertAttachment: true,
            maxAttachmentSize:   0,
            allowProprietary:    false,
            canShowProprietary:  true,
            businessUnit:        lodash.get(this.selectedRelation, 'businessUnit', ''),
            attachmentGrp:       lodash.get(this.selectedRelation, 'attachGrpTaskPlan', 0),
            viewingDoc:          false,
            whereUsedModule:     "CA"
        };
        this.setupAttachBars(this.caCodeAttachmentSettings);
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

    getOriginalGridData(): CaTaskPlanTemplateLowerDTO[] {
        return this.caTaskPlanTemplateRelationGridData;
    }
    getCurrentGridResults(): CaTaskPlanTemplateLowerDTO[] {
        return this.currentCaTaskPlanTemplateRelationGridData;
    }
    getCurrentSelectedRecord(): CaTaskPlanTemplateLowerDTO {
        return this.selectedRelation;
    }
    getCurrentRecordIndex(): number {
        return this.selectedRelationIndex;
    }
    setCurrentGridResults(gridData: CaTaskPlanTemplateLowerDTO[]) {
        this.currentCaTaskPlanTemplateRelationGridData = lodash.cloneDeep(gridData);
    }
    setCurrentSelectedRecord(record: CaTaskPlanTemplateLowerDTO) {
        this.selectedRelation = record;
    }
    setCurrentRecordIndex(index: number) {
        this.selectedRelationIndex = index;
    }

    loadGridConfigAndData () {
        this.caTaskPlanTemplateLowerGridConfig = this.getListGridConfigs();
        this.loadCaTaskPlanTemplateData();
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.caTaskPlanTemplateLowerGridContainer);
        gridConfig.columns = this.caTaskPlanTemplateFormViewService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.readOnly,
        };
        gridConfig.onContentReady = (e) => {
            let keys = e.component.getSelectedRowKeys();
            let lastSelectedRow = this.selectedRelation;
            if (!this.currentCaTaskPlanTemplateRelationGridData || this.currentCaTaskPlanTemplateRelationGridData.length == 0) {
                this.selectedRelation = null;
                this.selectedRelationIndex = -1;
            } else if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                this.setRelationRecord(this.currentCaTaskPlanTemplateRelationGridData[0]);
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
            if ((e.data && e.data.businessUnit != this.userData.businessUnit) || this.readOnly || this.domain.isRecordEdited()) {
                this.disabledDeleteRelationBtn = true;
                e.component.columnOption("correctCode", "allowEditing", false);
                e.component.columnOption("taskSequence", "allowEditing", false);
                e.component.columnOption("assignTo", "allowEditing", false);
            } else {
                this.disabledDeleteRelationBtn = false;
                e.component.columnOption("correctCode", "allowEditing", true);
                e.component.columnOption("taskSequence", "allowEditing", true);
                e.component.columnOption("assignTo", "allowEditing", true);
            }
            if (!this.relationDataEdited) {
                this.setRelationRecord(e.data);
                this.selectedRelationCopy = lodash.cloneDeep(e.data);
                e.component.selectRows([this.selectedRelation], false);
            } else {
                return;
            }
        };
        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            if (this.relationDataEdited && !lodash.isEqual(e.data, this.selectedRelation)) {
                e.cancel = true;
            }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onEditorPreparing', e );
            if (!e.row) {
                return;
            }
            e.editorOptions.onValueChanged = (args) => {
                if (e.dataField == "correctCode") {
                    e.row.data.correctCode = args.value;
                } else if (e.dataField == "taskSequence") {
                    e.row.data.taskSequence = args.value;
                } else if (e.dataField == "assignTo") {
                    e.row.data.assignTo = args.value;
                }
                this.relationDataEdited = true;
                this.dataGrid.getGridInstance().refresh();
            };
        };
        gridConfig.stateStoring = this.caTaskPlanTemplateLowerGridHelper.initGridStateStoring(this.domain.lowerGridSettings);
        gridConfig.toolbar = this.caTaskPlanTemplateLowerGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    descriptionChanged() {
        this.codeMaintenanceFormViewComponent.valueChanged();
        this.caCodeAttachmentSettings.isViewOnly = this.readOnly || this.domain.isRecordEdited();
    }

    findNextSequenceNumber () {
        let newSequence = 0;
        if (this.caTaskPlanTemplateRelationGridData && this.caTaskPlanTemplateRelationGridData.length > 0) {
            let sequences = this.caTaskPlanTemplateRelationGridData.map(ele =>  ele.taskSequence);
            if ( sequences.length > 0 ) {
                newSequence = Math.max.apply( null, sequences );
            } else {
                newSequence = 0;
            }
        }
        return ++newSequence;
    }

    addRelation() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params: CaTaskPlanTemplateLowerDTO = {
            "templateUlsn":             this.domain.currentSelectedRecord.templateUlsn,
            "businessUnit":             this.userData.businessUnit,
            "caTaskPlanTemplateLowPk":  0,
            "taskSequence":             this.findNextSequenceNumber(),
        };
        this.currentCaTaskPlanTemplateRelationGridData.push(params);
        this.caTaskPlanTemplateRelationGridData.push(params);
        this.selectedRelation = params;
        this.selectedRelationIndex = this.currentCaTaskPlanTemplateRelationGridData.length - 1;
        this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        this.dataGrid.getGridInstance().refresh();
        this.setMemoAndAttachment();
    }

    deleteRelationConfirm() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_WITH_RELATIONS_CONFIRM, MESSAGE_DIALOG_BOX.YESNO)
            .then(res => {
                if (res == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteRelation();
                }
            });
    }

    deleteRelation() {
        let params: CaTaskPlanCaCodeTemplateDeleteRequestDTO = {
            "caTaskPlanTemplateLowPk": this.selectedRelation.caTaskPlanTemplateLowPk,
            "templateUlsn":            this.domain.currentSelectedRecord.templateUlsn,
            "businessUnit":            this.selectedRelation.businessUnit,
        };
        this.caTaskPlanTemplateFormViewService.deleteCaCodeTemplateData(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.caTaskPlanTemplateRelationList = lodash.get(data, 'taskPlanTemplateNameData', []);
                this.caTaskPlanTemplateRelationGridData = lodash.cloneDeep(this.domain.caTaskPlanTemplateRelationList);
                this.currentCaTaskPlanTemplateRelationGridData = lodash.cloneDeep(this.domain.caTaskPlanTemplateRelationList);
                this.setRecordAndRefresh();
                this.gridDataSource.refreshMapSource();
            }
        });
    }

    setRecordAndRefresh() {
        if (this.currentCaTaskPlanTemplateRelationGridData && this.currentCaTaskPlanTemplateRelationGridData.length > 0) {
            this.selectedRelationIndex = this.currentCaTaskPlanTemplateRelationGridData.findIndex(item => item.templateLlsn == this.selectedRelation.templateLlsn);
            if (this.selectedRelationIndex < this.currentCaTaskPlanTemplateRelationGridData.length) {
                this.setRelationRecord(this.currentCaTaskPlanTemplateRelationGridData[this.selectedRelationIndex]);
            } else if (this.selectedRelationIndex > 0) {
                this.setRelationRecord(this.currentCaTaskPlanTemplateRelationGridData[--this.selectedRelationIndex]);
            } else {
                this.setRelationRecord(this.currentCaTaskPlanTemplateRelationGridData[0]);
            }
        } else {
            this.selectedRelation = {};
        }
        this.dataGrid.getGridInstance().refresh();
    }

    saveRelation() {
        let param: CaTaskPlanTemplateLowerDTO = {
            "caTaskPlanTemplateLowPk": this.selectedRelation.caTaskPlanTemplateLowPk,
            "correctCode":             this.selectedRelation.correctCode ? this.selectedRelation.correctCode.toUpperCase() : null,
            "businessUnit":            this.selectedRelation.businessUnit,
            "correctLongDesc":         this.selectedRelation.correctLongDesc ? this.selectedRelation.correctLongDesc : null,
            "assignTo":                this.selectedRelation.assignTo ? this.selectedRelation.assignTo : null,
            "templateLlsn":            this.selectedRelation.templateLlsn ? this.selectedRelation.templateLlsn : 0,
            "templateUlsn":            this.domain.currentSelectedRecord.templateUlsn,
            "attachGrpTaskPlan":       this.selectedRelation.attachGrpTaskPlan ? this.selectedRelation.attachGrpTaskPlan : 0,
            "memoText":                this.memoText ? this.memoText : null,
            "textEdited":              this.selectedRelation.textEdited ? true : false,
            "codeEdited":              this.selectedRelation.codeEdited ? true : false,
            "taskSequence":            this.selectedRelation.taskSequence,
        };
        this.saveCaTaskPlanTemplateLower([param]);
    }

    prepareSaveRequestParams(recordsToSave: CaTaskPlanTemplateLowerDTO[]) {
        let params: CaTaskPlanCaCodeTemplateSaveRequestDTO = {
            taskPlanTemplateLowerData:      [],
            templateUlsn:                   this.domain.currentSelectedRecord.templateUlsn,
            businessUnit:                   this.userData.businessUnit,
            queryLbu:                       this.domain.queryData.usingChildren,
        }
        let invalid = false;
        let warningMessage = "";
        let nextSeqNum = this.findNextSequenceNumber();
        for (var i = 0; i < recordsToSave.length; i++) {
            if (recordsToSave[i].correctCode) {
                recordsToSave[i].templateUlsn = this.record.templateUlsn;
                let caCodeRelation: CaTaskPlanTemplateLowerDTO = {
                    "caTaskPlanTemplateLowPk": recordsToSave[i].caTaskPlanTemplateLowPk ? recordsToSave[i].caTaskPlanTemplateLowPk : 0,
                    "templateLlsn":            recordsToSave[i].templateLlsn ? recordsToSave[i].templateLlsn : 0,
                    "templateUlsn":            this.domain.currentSelectedRecord.templateUlsn,
                    "correctCode":             recordsToSave[i].correctCode,
                    "correctLongDesc":         recordsToSave[i].correctLongDesc,
                    "taskSequence":            recordsToSave[i].taskSequence || nextSeqNum++,
                    "businessUnit":            this.userData.businessUnit,
                    "assignTo":                recordsToSave[i].assignTo,
                    "attachGrpTaskPlan":       recordsToSave[i].attachGrpTaskPlan,
                    "memoText":                recordsToSave[i].memoText,
                    "textEdited":              recordsToSave[i].textEdited,
                    "codeEdited":              this.relationDataEdited,
                };
                params.taskPlanTemplateLowerData.push(caCodeRelation);
            } else {
                warningMessage = this.getVariMessage(this.vari[0].INVALID_TASK_CODE);
                invalid = true;
                break;
            }
            if (invalid) {
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                if (this.relationNewRecord) {
                    this.setParamOnError();
                } else {
                    this.multiSelectFormViewFindForm = false;
                }
            }
        }
        return {
            invalid: invalid,
            params: params,
        }
    }

    saveCaTaskPlanTemplateLower(recordsToSave: CaTaskPlanTemplateLowerDTO[]) {
        let requestParams = this.prepareSaveRequestParams(recordsToSave);
        let params: CaTaskPlanCaCodeTemplateSaveRequestDTO = requestParams.params;
        let invalid = requestParams.invalid;
        if (!invalid) {
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit;
            TipAttachmentBarComponent.saveAttachmentBars([this.caCodeAttachment])
                .then(() => {
                    this.caTaskPlanTemplateFormViewService.saveCaTaskPlanCaCodeTemplate(params).subscribe(data => {
                        if (data.message) {
                            let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);                    
                            if (!this.multiSelectFormViewFindForm) {
                                this.setParamOnError();
                            }
                        } else {
                            this.updateDmWhereUsedList(data.taskPlanTemplateNameData);
                            this.relationDataEdited = false;
                            this.relationNewRecord = false;
                            this.templateTextUpdated = false;
                            this.multiSelectFormViewFindForm = false;
                            this.domain.caTaskPlanTemplateRelationList = lodash.cloneDeep(data.taskPlanTemplateNameData);
                            this.caTaskPlanTemplateRelationGridData = lodash.cloneDeep(data.taskPlanTemplateNameData);
                            this.currentCaTaskPlanTemplateRelationGridData = lodash.cloneDeep(data.taskPlanTemplateNameData);
                            this.setRecordAndRefresh();
                            this.gridDataSource.refreshMapSource();
                        }
                    });
                });
        }
    }

    fetchCaTaskPlanTemplateLowerDataFromDb(): Promise<boolean> {
        if (objectIsEmpty(this.domain.currentSelectedRecord)) {
            this.domain.caTaskPlanTemplateRelationList = [];
            return Promise.resolve(false);
        } else {
            let params: CaTaskPlanTemplateNameRequestDTO = {
                "businessUnit": this.record.businessUnit,
                "templateUlsn": this.record.templateUlsn,
            };
            return firstValueFrom(this.caTaskPlanTemplateFormViewService.getCaTaskPlanTemplateNameData(params))
                .then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            return false;
                        });
                    } else {                        
                        this.loadData(lodash.get(data, 'taskPlanTemplateNameData', []));
                        return true;
                    }
                });
        }
    }

    loadData(relationDataList: CaTaskPlanTemplateLowerDTO[]) {
        this.domain.caTaskPlanTemplateRelationList = relationDataList;
        this.domain.caTaskPlanTemplateRelationList.sort((a, b) => a.taskSequence - b.taskSequence);
        this.currentCaTaskPlanTemplateRelationGridData = lodash.cloneDeep(this.domain.caTaskPlanTemplateRelationList);
        this.caTaskPlanTemplateRelationGridData = lodash.cloneDeep(this.domain.caTaskPlanTemplateRelationList);
        if (this.selectedRelation) {
            this.selectedRelation = this.currentCaTaskPlanTemplateRelationGridData.filter((item) => item.templateLlsn == this.selectedRelation.templateLlsn)[0];
            this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        }
        this.dataGrid.getGridInstance().refresh();
        this.gridDataSource.refreshMapSource();
    }

    rowCancelChanges() {
        TipAttachmentBarComponent.cancelAttachmentBars([this.caCodeAttachment])
            .then(() => {
                this.selectedRelationIndex = this.caTaskPlanTemplateRelationGridData.findIndex(item => item.templateLlsn == this.selectedRelation.templateLlsn);
                if (this.relationNewRecord) {
                    this.currentCaTaskPlanTemplateRelationGridData.splice(this.currentCaTaskPlanTemplateRelationGridData.length-1, 1);
                    this.caTaskPlanTemplateRelationGridData.splice(this.selectedRelationIndex, 1);
                    if (this.currentCaTaskPlanTemplateRelationGridData.length > 0) {
                        if (this.selectedRelationIndex == 0) {
                            this.setRelationRecord(this.currentCaTaskPlanTemplateRelationGridData[this.selectedRelationIndex]);
                        } else {
                            this.selectedRelationIndex = this.currentCaTaskPlanTemplateRelationGridData.length-1;
                            this.setRelationRecord(this.currentCaTaskPlanTemplateRelationGridData[this.selectedRelationIndex]);
                        }
                    }
                } else {
                    this.selectedRelation = lodash.cloneDeep(this.selectedRelationCopy);
                    this.caTaskPlanTemplateRelationGridData[this.selectedRelationIndex] = lodash.cloneDeep(this.selectedRelation);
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
        return !this.domain.currentSelectedRecord || this.relationDataEdited  || this.domain.isViewOnly() || this.domain.isRecordEdited() || this.readOnly || this.disabledDeleteRelationBtn
            || !this.currentCaTaskPlanTemplateRelationGridData || this.currentCaTaskPlanTemplateRelationGridData.length == 0 || (this.selectedRelation && this.userData.businessUnit != this.selectedRelation.businessUnit);
    }

    disableSaveRelation() {
        return !this.relationDataEdited || this.domain.isViewOnly() || this.domain.isRecordEdited() || this.readOnly;
    }

    setRelationRecord(record: CaTaskPlanTemplateLowerDTO) {
        if (record) {
            this.selectedRelation = record;
            this.selectedRelationIndex = this.currentCaTaskPlanTemplateRelationGridData ? this.currentCaTaskPlanTemplateRelationGridData.findIndex(item => item.templateLlsn == record.templateLlsn) : -1;
            this.setMemoAndAttachment();
            this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        }
    }

    caCodeAttachmentSaveEvent(event) {
        this.selectedRelation.attachGrpTaskPlan = event;
        this.relationDataEdited = true;
    }

    loadCaTaskPlanTemplateData() {
        this.fetchCaTaskPlanTemplateLowerDataFromDb().then(success => {
            if (success) {
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
            }
        });
    }

    refreshCaTaskPlanTemplateGrid() {
        if (this.domain.caTaskPlanTemplateRelationList?.length <= 0) {
            this.loadCaTaskPlanTemplateData();
        } else {
            this.caTaskPlanTemplateRelationGridData = lodash.cloneDeep(this.domain.caTaskPlanTemplateRelationList);
            this.currentCaTaskPlanTemplateRelationGridData = lodash.cloneDeep(this.caTaskPlanTemplateRelationGridData);
            if (this.currentCaTaskPlanTemplateRelationGridData && this.currentCaTaskPlanTemplateRelationGridData.length > 0) {
                this.setRelationRecord(this.currentCaTaskPlanTemplateRelationGridData[0]);
            }
            this.gridDataSource.refreshMapSource();
        }
        this.relationDataEdited = false;
    }

    onCaCodeValueChanged(e: ValueChangedEvent) {
		this.selectedRelation.correctCode = e.value.toUpperCase();
        this.relationDataEdited = true;
	}

    openCaCodeFindForm(index?: number) {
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
            this.caCodeFindForm.loadComponent()
                .then( component => {
                    component.showFindForm(this.multiSelectFormViewFindForm, "CA");
                });
        }
    }

    caCodeGridClickOK(rows: CaCodeFindFormEvent) {
        if (this.multiSelectFormViewFindForm && this.isValidForMultipleInsert(rows)) {
            this.saveCaTaskPlanTemplateLower(rows);
        } else {
            this.selectedRelation.correctCode = rows[0].correctCode;
            this.selectedRelation.correctLongDesc = rows[0].correctLongDesc;
            this.selectedRelation.businessUnit = this.userData.businessUnit;
            this.selectedRelation.origBusinessUnit = rows[0].businessUnit;
            this.selectedRelation.codeEdited = true;
            this.relationDataEdited = true;
        }
    }

    onAssignToValueChanged(e: ValueChangedEvent) {
		this.selectedRelation.assignTo = e.value;
        this.relationDataEdited = true;
	}

    openAssignToFindForm(index?: number) {
        let formViewGridkey = index!=undefined ? this.dataGrid.getGridInstance().getKeyByRowIndex(index) : {};
        if(this.relationDataEdited && !lodash.isEqual(formViewGridkey, this.selectedRelation)) {
            return;
        }
        if(!this.relationDataEdited || lodash.isEqual(formViewGridkey, this.selectedRelation)) {
            if (!this.relationDataEdited) {
                this.setRelationRecord(formViewGridkey);
            }
            this.reassigneeFindForm.loadComponent()
                .then( component => {
                    component.openReassignModal(false);
                });
        }
    }

    approvalGroupFindFormGridClickOK(selectedRow: AssigneeRecordDataDTO[]) {
        if (selectedRow && selectedRow[0]) {
            if (selectedRow[0].apprGrp || selectedRow[0].description) {
                this.selectedRelation.assignTo = selectedRow[0].apprGrp;
            } else if (selectedRow[0].loginId) {
                this.selectedRelation.assignTo = selectedRow[0].loginId;
            }
            this.relationDataEdited = true;
            this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        }
    }

    validationCheck() {
        if (!this.record.templateName || !this.record.templateName.trim()) {
            this.messageDialogBoxService.show(this.vari[0].INVALID_TASK_PLAN_TEMPLATE, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus('templateName');
            });
            return true;
        }
        return false;
    }

    saveData() {
        if (!this.validationCheck()) {
            let params: SaveCaTaskPlanTemplateUpperDTO = {
                "caTaskPlanTemplateUppPk": this.record.caTaskPlanTemplateUppPk,
                "templateUlsn":            this.record.templateUlsn,
                "templateName":            this.record.templateName,
                "templateDesc":            this.record.templateDesc,
                "businessUnit":            this.userData.businessUnit,
                "LastQueriedTemplateName": this.domain.queryData.templateName,
                "LastQueriedTemplateDesc": this.domain.queryData.templateDesc,
            };
            this.caTaskPlanTemplateFormViewService.saveCaTaskPlanUpperData(params)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('saveUpdateCaTaskPlanTemplate: ', data);
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let savedRecord = data.templateNameList.filter(item => item.templateName == this.record.templateName)[0];
                        savedRecord.dateModified = dateToFrmtDate(frmtDateToDate(savedRecord.dateModified));
                        this.codeMaintenanceFormViewComponent.updateRecordInGrid(savedRecord, this.filterBy.bind(this));
                        this.codeMaintenanceFormViewComponent.changeRecordTo(savedRecord);
                        this.domain.clearFlags();
                    }
                });
        }
    }
    
    filterBy(record: CaTaskPlanTemplateUpper, item: CaTaskPlanTemplateUpper) {
        return item?.caTaskPlanTemplateUppPk == record?.caTaskPlanTemplateUppPk;
    }
    
    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if ((this.relationDataEdited || this.domain.isRecordEdited()) && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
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

    recordChanged(record: CaTaskPlanTemplateUpper) {
        this.record = record ? lodash.cloneDeep(record) : {};
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord()) ||
            (!objectIsEmpty(record) && (record.businessUnit != this.userData.businessUnit));
    }

    isValidForMultipleInsert(relationList) {
        if (relationList.length == 0) {
            return false;
        }
        
        return true;
    }

    updateDmWhereUsedList(savedData: CaTaskPlanTemplateLowerDTO[]): void {
        this.caCodeAttachment.settings.prevAttachGrp = this.caCodeAttachment.settings.attachmentGrp;
        this.caCodeAttachment.settings.dmWhereUsedDTOList = [];
        for (let savedRow of savedData) {
            let prevRow = this.domain.caTaskPlanTemplateRelationList?.find(row => row.templateLlsn == savedRow.templateLlsn);
            if (!prevRow || savedRow.attachGrpTaskPlan != prevRow.attachGrpTaskPlan) {
                this.caCodeAttachment.settings.dmWhereUsedDTOList.push({
                    prevAttachGrp: prevRow ? prevRow.attachGrpTaskPlan : 0,
                    attachmentGrp: savedRow.attachGrpTaskPlan ?? 0,
                    moduleType:    this.caCodeAttachment.settings.moduleType,
                    businessUnit:  this.caCodeAttachment.settings.businessUnit,
                    paramTypeCode: null,
                    partAssetNum: null,
                    critTaskSerial: savedRow.correctCode,
                    attachBarName: "Corrective Action/Preventive Action",
                    seqSuppNum: null,
                    whereUsedModule: "CA"
                });
            } else if(prevRow && prevRow.attachGrpTaskPlan > 0 && prevRow.attachGrpTaskPlan == savedRow.attachGrpTaskPlan
                && prevRow.correctCode != savedRow.correctCode) {
                    let req: DmWhereUsedRequestDTO = {
                        dmWhereUsedDTOList: [{
                            prevAttachGrp: prevRow.attachGrpTaskPlan,
                            attachmentGrp: savedRow.attachGrpTaskPlan,
                            moduleType:    this.caCodeAttachment.settings.moduleType,
                            businessUnit:  this.caCodeAttachment.settings.businessUnit,
                            paramTypeCode: null,
                            partAssetNum: null,
                            critTaskSerial: savedRow.correctCode,
                            attachBarName: "Corrective Action/Preventive Action",
                            seqSuppNum: null   ,
                            whereUsedModule: "CA" 
                        }]
                    }
                    this.caTaskPlanTemplateFormViewService.updateDmWhereUsedList(req).subscribe(data => {
                        if(data.message) {
                            this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                        }
                    });  
                }  
        };
        TipAttachmentBarComponent.updateDmWhereUsedList([this.caCodeAttachment]);
    }
}
