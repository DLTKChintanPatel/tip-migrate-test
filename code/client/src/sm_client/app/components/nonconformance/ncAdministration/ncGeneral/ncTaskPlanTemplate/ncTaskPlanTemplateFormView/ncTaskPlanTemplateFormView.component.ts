import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import $log from 'hlog';
import lodash from 'lodash';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { NcTaskPlanTemplateDomain } from '../ncTaskPlanTemplate.domain';
import { NcTaskPlanTemplateFormViewService } from './ncTaskPlanTemplateFormView.service';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { AssigneeRecordDataDTO } from 'src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model';
import { dateToFrmtDate, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { NcTaskCodeFindFormComponent, NcTaskCodeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/ncTaskCodeFindForm/ncTaskCodeFindForm.component';
import { NcTaskPlanTaskCodeTemplatelDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncTaskPlanTaskCodeTemplatelDeleteRequestDTO.model';
import { NcTaskPlanTaskCodeTemplateSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncTaskPlanTaskCodeTemplateSaveRequestDTO.model';
import { TaskPlanTemplateLowerDTO } from 'src/sm_client/app/common/dataservice/dto/taskPlanTemplateLowerDTO.model';
import { NcTaskPlanTemplateUpper } from 'src/sm_client/app/common/dataservice/domain/ncTaskPlanTemplateUpper.model';
import { NcTaskPlanTemplateNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncTaskPlanTemplateNameRequestDTO.model';
import { SaveNcTaskPlanTemplateUpperDTO } from 'src/sm_client/app/common/dataservice/dto/saveNcTaskPlanTemplateUpperDTO.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { NcPwadmin } from 'src/sm_client/app/common/dataservice/domain/ncPwadmin.model';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import NonconformanceService from '../../../../nonconformance.service';

@Component({
    selector: 'nc-task-plan-template-form-view',
    templateUrl: './ncTaskPlanTemplateFormView.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceFormViewComponent,
    FormsModule,
    CommonModule,
    DxHtmlEditorModule,
    DxTextBoxModule,
    GridComponent,
    TipAttachmentBarComponent,
    ReassigneeFindFormComponent,
    NcTaskCodeFindFormComponent
  ]

})
export class NcTaskPlanTemplateFormView extends BaseComponentController implements OnInit, OnDestroy {
    ncTaskPlanTemplateFormViewService: NcTaskPlanTemplateFormViewService;
    angularDataService: AngularDataService;
    domain: NcTaskPlanTemplateDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    ncTaskPlanTemplateLowerGridConfig: TipGridConfig<TaskPlanTemplateLowerDTO>;
    ncTaskPlanTemplateLowerGridHelper: GridHelper;
    selectedRelation: TaskPlanTemplateLowerDTO;
    selectedRelationCopy: TaskPlanTemplateLowerDTO;
    currentNcTaskPlanTemplateRelationGridData: TaskPlanTemplateLowerDTO[];
    updatedNcTaskPlanTemplateRelationGridData: TaskPlanTemplateLowerDTO[];
    ncTaskPlanTemplateRelationGridData: TaskPlanTemplateLowerDTO[];
    relationNewRecord: boolean;
    selectedRelationIndex: number;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    ncTaskPlanTemplateLowerGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    ncTaskPlanTemplateLowerGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    templateTextUpdated: boolean;
    reassigneeFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    disabledDeleteRelationBtn: boolean = false;
    taskPlanTypeList: { id: string; name: any; }[];
    @ViewChild(ReassigneeFindFormComponent) set reassigneeFindFormInit(e: ReassigneeFindFormComponent) {
        this.reassigneeFindForm.componentSetter(e);
    };
    ncTaskCodeFindForm = new LazyLoadedChildHelper<NcTaskCodeFindFormComponent>();
    @ViewChild(NcTaskCodeFindFormComponent) set ncTaskCodeFindFormInit(e: NcTaskCodeFindFormComponent) {
        this.ncTaskCodeFindForm.componentSetter(e);
    };
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild("ncTaskCodeAttachment") ncTaskCodeAttachment: TipAttachmentBarComponent;
    @ViewChild("ncTaskCodeHtmlEditor") ncTaskCodeHtmlEditorComponent: DxHtmlEditorComponent;
    ncTaskCodeAttachmentSettings: TipAttachmentSettings;
    memoText: string;
    record: NcTaskPlanTemplateUpper;
    readOnly: boolean;
    gridDataSource: TipGridDataSource<TaskPlanTemplateLowerDTO>;
    multiSelectFormViewFindForm: boolean;
    private ncPwAdmin: NcPwadmin;
    nonconformanceService: NonconformanceService;
    private ncPwAdminLoaded: boolean = false;

    constructor(ncTaskPlanTemplateFormViewService: NcTaskPlanTemplateFormViewService, angularDataService: AngularDataService,
        ncTaskPlanTemplateDomain: NcTaskPlanTemplateDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, nonconformanceService: NonconformanceService, router: Router) {
        super("ncTaskPlanTemplateFormView", angularDataService, navigationService, ncTaskPlanTemplateDomain, tipSharedService, router);

        this.ncTaskPlanTemplateFormViewService = ncTaskPlanTemplateFormViewService;
        this.domain = ncTaskPlanTemplateDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.nonconformanceService = nonconformanceService || null;
        this.currentNcTaskPlanTemplateRelationGridData = [];
        this.ncTaskPlanTemplateRelationGridData = [];
        this.updatedNcTaskPlanTemplateRelationGridData = [];
        this.memoText = "";

        this.ncTaskPlanTemplateLowerGridContainer = GRID_CONTAINERS_GENERIC_NAMES.NC_TASK_TEMPLATE_LOWER_LIST_GRID_CONTAINER;
        this.ncTaskPlanTemplateLowerGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.NC_TASK_TEMPLATE_LOWER_LIST_GENERIC_NAME;
        this.relationNewRecord = false;
        this.selectedRelation = null;
        this.record = {};
        this.multiSelectFormViewFindForm = false;
        this.ncPwAdmin = {} as NcPwadmin;
        this.ncPwAdmin.allowEditDescTaskPlanTemp = 'F';
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain as any, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.recordChanged(this.domain.getCurrentSelectedRecord());
            this.fetchNcTaskPlanTemplateLowerDataFromDb()
                .then(() => {
                    this.setGridDataSource();
                    this.refreshNcTaskPlanTemplateGrid();
                    this.setMemoAndAttachment();
                });
        });

        this.subscribeToEventQueueService(this.domain as any, DOMAIN_EVENT_TYPES.CREATE_RECORD, () => {
            this.recordChanged(this.domain.getNewRecord(this.userData));
            this.currentNcTaskPlanTemplateRelationGridData = [];
            this.ncTaskPlanTemplateRelationGridData = [];
            this.gridDataSource.refreshMapSource();
            this.selectedRelation = null;
            this.selectedRelationIndex = -1;
            this.setMemoAndAttachment();
        });

        this.subscribeToEventQueueService(this.domain as any, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            this.recordChanged(this.domain.getCurrentSelectedRecord());
            this.refreshNcTaskPlanTemplateGrid();
            this.setMemoAndAttachment();
        });

        this.subscribeToEventQueueService(this.domain as any, DOMAIN_EVENT_TYPES.SAVE_CHANGES, () => {
            this.saveData();
        });
        this.getAttachmentSettings();
        this.taskPlanTypeList = this.ncTaskPlanTemplateFormViewService.getTaskPlanTypeList(this.lang());
        this.initializeNcPwAdmin();
    }

    private async initializeNcPwAdmin(): Promise<void> {
        if (this.ncPwAdminLoaded || !this.userData?.loginId || !this.userData?.businessUnit || !this.nonconformanceService) {
            return;
        }
        try {
            const params: pwAdminRequestDTO = {
                loginId: this.userData.loginId,
                businessUnit: this.userData.businessUnit
            };
            const data = await firstValueFrom(this.nonconformanceService.getNcPwAdmin(params)) as any;
            if (data?.ncPwAdmin && !data.message) {
                this.ncPwAdmin = data.ncPwAdmin;
                this.refreshGridColumns();
            } else {
                console.warn('Failed to load NC PwAdmin permissions, using defaults');
            }
        } catch (error) {
            console.error('Error loading NC PwAdmin:', error);
        } finally {
            this.ncPwAdminLoaded = true;
        }
    }

    private refreshGridColumns(): void {
        if (!this.dataGrid?.getGridInstance()) return;
        if (this.ncPwAdmin?.allowEditDescTaskPlanTemp === 'T') {
            const newColumns = this.ncTaskPlanTemplateFormViewService.getListGridColumns(
                this.lang(),
                this.taskPlanTypeList,
                this.ncPwAdmin
            );
            this.dataGrid.getGridInstance().option('columns', newColumns);
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.ncTaskPlanTemplateLowerGridHelper = new GridHelper(this.angularDataService, this.ncTaskPlanTemplateLowerGridContainer,
                this.ncTaskPlanTemplateLowerGridGenericName, this.dataGrid.getGridInstance());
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
                    this.memoTextModified();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        }
        setHtmlConfigToComponent(this.ncTaskCodeHtmlEditorComponent, editorConfig);
    }

    memoTextModified() {
        this.templateTextUpdated = true;
        this.domain.relationDataEdited = true;
    }

    setMemoAndAttachment() : void {
        // this.getMemo();
        this.ncTaskCodeAttachmentSettings.isViewOnly = this.readOnly || this.domain.isRecordEdited();
        this.ncTaskCodeAttachmentSettings.businessUnit = lodash.get(this.selectedRelation, 'businessUnit', '');
        this.ncTaskCodeAttachmentSettings.attachmentGrp = lodash.get(this.selectedRelation, 'attachGrpTaskPlan', 0);
        this.memoText = lodash.get(this.selectedRelation, 'memoText', '');
    }

    getAttachmentSettings() {
        this.ncTaskCodeAttachmentSettings = {
            isViewOnly:          this.readOnly || this.domain.isRecordEdited(),
            moduleType:          "NC",
            canInsertAttachment: true,
            maxAttachmentSize:   0,
            allowProprietary:    false,
            canShowProprietary:  true,
            businessUnit:        lodash.get(this.selectedRelation, 'businessUnit', ''),
            attachmentGrp:       lodash.get(this.selectedRelation, 'attachGrpTaskPlan', 0),
            viewingDoc:          false
        };
        this.setupAttachBars(this.ncTaskCodeAttachmentSettings);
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

    getOriginalGridData(): TaskPlanTemplateLowerDTO[] {
        return this.ncTaskPlanTemplateRelationGridData;
    }
    getCurrentGridResults(): TaskPlanTemplateLowerDTO[] {
        return this.currentNcTaskPlanTemplateRelationGridData;
    }
    getCurrentSelectedRecord(): TaskPlanTemplateLowerDTO {
        return this.selectedRelation;
    }
    getCurrentRecordIndex(): number {
        return this.selectedRelationIndex;
    }
    setCurrentGridResults(gridData: TaskPlanTemplateLowerDTO[]) {
        this.currentNcTaskPlanTemplateRelationGridData = lodash.cloneDeep(gridData);
    }
    setCurrentSelectedRecord(record: TaskPlanTemplateLowerDTO) {
        this.selectedRelation = record;
    }
    setCurrentRecordIndex(index: number) {
        this.selectedRelationIndex = index;
    }

    loadGridConfigAndData () {
        this.ncTaskPlanTemplateLowerGridConfig = this.getListGridConfigs();
        this.loadNcTaskPlanTemplateData();
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.ncTaskPlanTemplateLowerGridContainer);
        gridConfig.columns = this.ncTaskPlanTemplateFormViewService.getListGridColumns(this.lang(), this.taskPlanTypeList, this.ncPwAdmin);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.readOnly,
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            let keys = e.component.getSelectedRowKeys();
            let lastSelectedRow = this.selectedRelation;
            if (!this.currentNcTaskPlanTemplateRelationGridData || this.currentNcTaskPlanTemplateRelationGridData.length == 0) {
                this.selectedRelation = null;
                this.selectedRelationIndex = -1;
            } else if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                this.setRelationRecord(this.currentNcTaskPlanTemplateRelationGridData[0]);
                e.component.selectRows([this.selectedRelation], false);
            } else if (lastSelectedRow && !lodash.isEqual(lastSelectedRow, this.selectedRelation)) {
                this.setRelationRecord(lastSelectedRow);
                e.component.selectRows([this.selectedRelation], false);
            }
            this.gridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.setRelationRecord.bind(this)
            });
            if (this.currentNcTaskPlanTemplateRelationGridData.length > 0) {
                e.component.selectRows([this.selectedRelation], false);
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!this.domain.relationDataEdited) {
                    this.setRelationRecord(e.data);
                }
                e.component.selectRows([this.selectedRelation], false);
            }
        };
        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != this.userData.businessUnit) || this.readOnly || this.domain.isRecordEdited()) {
                this.disabledDeleteRelationBtn = true;
                e.component.columnOption("taskCode", "allowEditing", false);
                e.component.columnOption("taskSequence", "allowEditing", false);
                e.component.columnOption("assignTo", "allowEditing", false);
                e.component.columnOption("taskDesc", "allowEditing", false);
            } else {
                this.disabledDeleteRelationBtn = false;
                e.component.columnOption("taskCode", "allowEditing", true);
                e.component.columnOption("taskSequence", "allowEditing", true);
                e.component.columnOption("assignTo", "allowEditing", true);
                e.component.columnOption("taskDesc", "allowEditing", this.ncPwAdmin?.allowEditDescTaskPlanTemp == 'T');
            }
            if (!this.domain.relationDataEdited) {
                this.setRelationRecord(e.data);
                this.selectedRelationCopy = lodash.cloneDeep(e.data);
                e.component.selectRows([this.selectedRelation], false);
            } else {
                return;
            }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            if (this.domain.relationDataEdited && !lodash.isEqual(e.data, this.selectedRelation)) {
                e.cancel = true;
            }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            e.editorOptions.onValueChanged = (args) => {
                if (e.dataField == "taskCode") {
                    e.row.data.taskCode = args.value;
                } else if (e.dataField == "taskSequence") {
                    e.row.data.taskSequence = args.value;
                } else if (e.dataField == "assignTo") {
                    e.row.data.assignTo = args.value;
                } else if (e.dataField == "taskDesc") {
                    e.row.data.taskDesc = args.value;
                    e.row.data.isEdited = "T";
                }
                this.domain.relationDataEdited = true;
                this.dataGrid.getGridInstance().refresh();
            };
        };
        gridConfig.stateStoring = this.ncTaskPlanTemplateLowerGridHelper.initGridStateStoring(this.domain.lowerGridSettings);
        gridConfig.toolbar = this.ncTaskPlanTemplateLowerGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    descriptionChanged() {
        this.codeMaintenanceFormViewComponent.valueChanged();
        this.ncTaskCodeAttachmentSettings.isViewOnly = this.readOnly || this.domain.isRecordEdited();
    }

    findNextSequenceNumber () {
        let newSequence = 0;
        if (this.ncTaskPlanTemplateRelationGridData && this.ncTaskPlanTemplateRelationGridData.length > 0) {
            let sequences = this.ncTaskPlanTemplateRelationGridData.map(ele =>  ele.taskSequence);
            if ( sequences.length > 0 ) {
                newSequence = Math.max.apply( null, sequences );
            } else {
                newSequence = 0;
            }
        }
        return ++newSequence;
    }

    addRelation() {
        this.domain.relationDataEdited = true;
        this.relationNewRecord = true;
        let params: TaskPlanTemplateLowerDTO = {
            "templateUlsn":             this.domain.currentSelectedRecord.templateUlsn,
            "businessUnit":             this.userData.businessUnit,
            "ncTaskPlanTemplateLowPk":  0,
            "taskSequence":             this.findNextSequenceNumber(),
            "preventPriorTaskEditSeq":  "N",
            "taskPlanType":             "B"
        };
        this.currentNcTaskPlanTemplateRelationGridData.push(params);
        this.ncTaskPlanTemplateRelationGridData.push(params);
        this.selectedRelation = params;
        this.selectedRelationIndex = this.currentNcTaskPlanTemplateRelationGridData.length - 1;
        this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        this.dataGrid.getGridInstance().refresh();
        this.setMemoAndAttachment();
    }

    deleteRelationConfirm() {
        this.messageDialogBoxService.show(this.lang().DELETE_RECORD_WITH_RELATIONS_CONFIRM, MESSAGE_DIALOG_BOX.YESNO)
            .then(res => {
                if (res == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteRelation();
                }
            });
    }

    deleteRelation() {
        let params: NcTaskPlanTaskCodeTemplatelDeleteRequestDTO = {
            "ncTaskPlanTemplateLowPk": this.selectedRelation.ncTaskPlanTemplateLowPk,
            "templateUlsn":            this.domain.currentSelectedRecord.templateUlsn
        };
        this.ncTaskPlanTemplateFormViewService.deleteTaskCodeTemplateData(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.ncTaskPlanTemplateRelationList = lodash.get(data, 'taskPlanTemplateNameData', []);
                this.ncTaskPlanTemplateRelationGridData = lodash.cloneDeep(this.domain.ncTaskPlanTemplateRelationList);
                this.currentNcTaskPlanTemplateRelationGridData = lodash.cloneDeep(this.domain.ncTaskPlanTemplateRelationList);
                this.setRecordAndRefresh();
                this.gridDataSource.refreshMapSource();
            }
        });
    }

    setRecordAndRefresh() {
        if (this.currentNcTaskPlanTemplateRelationGridData && this.currentNcTaskPlanTemplateRelationGridData.length > 0) {
            this.selectedRelationIndex = this.currentNcTaskPlanTemplateRelationGridData.findIndex(item => item.templateLlsn == this.selectedRelation.templateLlsn);
            if (this.selectedRelationIndex < this.currentNcTaskPlanTemplateRelationGridData.length) {
                this.setRelationRecord(this.currentNcTaskPlanTemplateRelationGridData[this.selectedRelationIndex]);
            } else if (this.selectedRelationIndex > 0) {
                this.setRelationRecord(this.currentNcTaskPlanTemplateRelationGridData[--this.selectedRelationIndex]);
            } else {
                this.setRelationRecord(this.currentNcTaskPlanTemplateRelationGridData[0]);
            }
        } else {
            this.selectedRelation = {};
        }
        this.dataGrid.getGridInstance().refresh();
    }

    saveRelation() {
        let param: TaskPlanTemplateLowerDTO = {
            "ncTaskPlanTemplateLowPk": this.selectedRelation.ncTaskPlanTemplateLowPk,
            "taskCode":                this.selectedRelation.taskCode ? this.selectedRelation.taskCode.toUpperCase() : null,
            "businessUnit":            this.userData.businessUnit,
            "taskSequence":            this.selectedRelation.taskSequence || this.findNextSequenceNumber(),
            "taskDesc":                this.selectedRelation.taskDesc ? this.selectedRelation.taskDesc : null,
            "assignTo":                this.selectedRelation.assignTo ? this.selectedRelation.assignTo : null,
            "preventPriorTaskEditSeq": this.selectedRelation.preventPriorTaskEditSeq,
            "taskPlanType":            this.selectedRelation.taskPlanType,
            "attachGrpTaskPlan":       this.selectedRelation.attachGrpTaskPlan,
            "skillLevel":              this.selectedRelation.skillLevel,
            "memoText":                this.memoText ? this.memoText : null,
        };
        this.saveNcTaskPlanTemplateLower([param]);
    }

    isTaskCodeAlreadyExists(taskCode: string) {
        let exists = false;
        for (let j = 0; j < this.currentNcTaskPlanTemplateRelationGridData.length; j++) {
            if (j == this.selectedRelationIndex) {
                continue;
            }
            exists = this.currentNcTaskPlanTemplateRelationGridData[j].taskCode == taskCode;
            if (exists) {
                break;
            }
        }
        return exists;
    }

    prepareSaveRequestParams(recordsToSave: TaskPlanTemplateLowerDTO[]) {
        let params: NcTaskPlanTaskCodeTemplateSaveRequestDTO = {
            taskPlanTemplateLowerData:      [],
            templateUlsn:                   this.domain.currentSelectedRecord.templateUlsn,
        }
        let warningMessage: string | null = null;
        let nextSeqNum = this.findNextSequenceNumber();
        for (const recordToSave of recordsToSave) {
            if (recordToSave.taskCode) {
                recordToSave.templateUlsn = this.record.templateUlsn;
                const ncTaskCodeRelation: TaskPlanTemplateLowerDTO = {
                    ncTaskPlanTemplateLowPk:    recordToSave.ncTaskPlanTemplateLowPk ? recordToSave.ncTaskPlanTemplateLowPk : 0,
                    templateUlsn:               this.domain.currentSelectedRecord.templateUlsn,
                    taskCode:                   recordToSave.taskCode,
                    taskDesc:                   recordToSave.taskDesc,
                    taskSequence:               recordToSave.taskSequence || nextSeqNum++,
                    preventPriorTaskEditSeq:    recordToSave.preventPriorTaskEditSeq,
                    taskPlanType:               recordToSave.taskPlanType,
                    businessUnit:               recordToSave.businessUnit,
                    assignTo:                   recordToSave.assignTo,
                    attachGrpTaskPlan:          recordToSave.attachGrpTaskPlan,
                    memoText:                   recordToSave.memoText,
                    skillLevel:                 recordToSave.skillLevel,
                };
                params.taskPlanTemplateLowerData.push(ncTaskCodeRelation);
            } else {
                warningMessage = this.getVariMessage(this.lang().ENTER_VALID_TASK_CODE);
                break;
            }
        }
        if (warningMessage != null) {
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            if (this.relationNewRecord) {
                this.setParamOnError();
            } else {
                this.multiSelectFormViewFindForm = false;
            }
        }
        return {
            invalid: recordsToSave.length == 0 || warningMessage != null,
            params: params,
        }
    }

    saveNcTaskPlanTemplateLower(recordsToSave: TaskPlanTemplateLowerDTO[]) {
        const {invalid, params} = this.prepareSaveRequestParams(recordsToSave);
        if (invalid) {
            return;
        }
        TipAttachmentBarComponent
            .saveAttachmentBars([this.ncTaskCodeAttachment])
            .then(() => {
                this.ncTaskPlanTemplateFormViewService
                    .saveNcTaskPlanTaskCodeTemplate(params)
                    .subscribe(data => {
                        if (data.message) {
                            let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                            if (!this.multiSelectFormViewFindForm) {
                                this.setParamOnError();
                            }
                        } else {
                            this.updateDmWhereUsedList(data.taskPlanTemplateNameData);
                            this.loadData(data.taskPlanTemplateNameData ?? []);
                            this.domain.relationDataEdited = false;
                            this.relationNewRecord = false;
                            this.templateTextUpdated = false;
                            this.multiSelectFormViewFindForm = false;
                        }
                    });
            });
    }

    fetchNcTaskPlanTemplateLowerDataFromDb(): Promise<boolean> {
        if (objectIsEmpty(this.domain.currentSelectedRecord)) {
            this.domain.ncTaskPlanTemplateRelationList = [];
            return Promise.resolve(false);
        } else {
            let params: NcTaskPlanTemplateNameRequestDTO = {
                "businessUnit": this.record.businessUnit,
                "templateUlsn": this.record.templateUlsn,
            };
            return firstValueFrom(this.ncTaskPlanTemplateFormViewService.getNcTaskPlanTemplateNameData(params))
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

    loadData(relationDataList: TaskPlanTemplateLowerDTO[]) {
        this.domain.ncTaskPlanTemplateRelationList = relationDataList;
        this.domain.ncTaskPlanTemplateRelationList.sort((a, b) => a.taskSequence - b.taskSequence);
        this.currentNcTaskPlanTemplateRelationGridData = lodash.cloneDeep(this.domain.ncTaskPlanTemplateRelationList);
        this.ncTaskPlanTemplateRelationGridData = lodash.cloneDeep(this.domain.ncTaskPlanTemplateRelationList);
        if (this.selectedRelation) {
            this.selectedRelation = this.currentNcTaskPlanTemplateRelationGridData.filter((item) => item.templateLlsn == this.selectedRelation.templateLlsn)[0];
            this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        }
        this.dataGrid.getGridInstance().refresh();
        this.gridDataSource.refreshMapSource();
    }

    rowCancelChanges() {
        TipAttachmentBarComponent.cancelAttachmentBars([this.ncTaskCodeAttachment])
            .then(() => {
                this.selectedRelationIndex = this.ncTaskPlanTemplateRelationGridData.findIndex(item => item.templateLlsn == this.selectedRelation.templateLlsn);
                if (this.relationNewRecord) {
                    this.currentNcTaskPlanTemplateRelationGridData.splice(this.currentNcTaskPlanTemplateRelationGridData.length-1, 1);
                    this.ncTaskPlanTemplateRelationGridData.splice(this.selectedRelationIndex, 1);
                    if (this.currentNcTaskPlanTemplateRelationGridData.length > 0) {
                        if (this.selectedRelationIndex == 0) {
                            this.setRelationRecord(this.currentNcTaskPlanTemplateRelationGridData[this.selectedRelationIndex]);
                        } else {
                            this.selectedRelationIndex = this.currentNcTaskPlanTemplateRelationGridData.length-1;
                            this.setRelationRecord(this.currentNcTaskPlanTemplateRelationGridData[this.selectedRelationIndex]);
                        }
                    }
                } else {
                    this.selectedRelation = lodash.cloneDeep(this.selectedRelationCopy);
                    this.ncTaskPlanTemplateRelationGridData[this.selectedRelationIndex] = lodash.cloneDeep(this.selectedRelation);
                    this.setRelationRecord(this.selectedRelation);
                }
                this.domain.relationDataEdited = false;
                this.relationNewRecord = false;
                this.setMemoAndAttachment();
                this.dataGrid.getGridInstance().refresh();
            });

    }

    setParamOnError() {
        this.domain.relationDataEdited = true;
        this.relationNewRecord = true;
    }

    disabledCreateRelation() {
        return !this.domain.currentSelectedRecord || this.domain.relationDataEdited || this.domain.isViewOnly() || this.domain.isRecordEdited() || this.readOnly
            || (this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit && this.userData.businessUnit == this.userData.masterBusinessUnit);
    }

    disabledDeleteRelation() {
        return !this.domain.currentSelectedRecord || this.domain.relationDataEdited  || this.domain.isViewOnly() || this.domain.isRecordEdited() || this.readOnly || this.disabledDeleteRelationBtn
            || !this.currentNcTaskPlanTemplateRelationGridData || this.currentNcTaskPlanTemplateRelationGridData.length == 0 || (this.selectedRelation && this.userData.businessUnit != this.selectedRelation.businessUnit);
    }

    disableSaveRelation() {
        return !this.domain.relationDataEdited || this.domain.isViewOnly() || this.domain.isRecordEdited() || this.readOnly;
    }

    setRelationRecord(record: TaskPlanTemplateLowerDTO) {
        if (record) {
            this.selectedRelation = record;
            this.selectedRelationIndex = this.currentNcTaskPlanTemplateRelationGridData ? this.currentNcTaskPlanTemplateRelationGridData.findIndex(item => item.templateLlsn == record.templateLlsn) : -1;
            this.setMemoAndAttachment();
            this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        }
    }

    ncTaskCodeAttachmentSaveEvent(event) {
        this.selectedRelation.attachGrpTaskPlan = event;
        this.domain.relationDataEdited = true;
    }

    loadNcTaskPlanTemplateData() {
        this.fetchNcTaskPlanTemplateLowerDataFromDb().then(success => {
            if (success) {
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
            }
        });
    }

    refreshNcTaskPlanTemplateGrid() {
        if (this.domain.ncTaskPlanTemplateRelationList?.length <= 0) {
            this.loadNcTaskPlanTemplateData();
        } else {
            this.ncTaskPlanTemplateRelationGridData = lodash.cloneDeep(this.domain.ncTaskPlanTemplateRelationList);
            this.currentNcTaskPlanTemplateRelationGridData = lodash.cloneDeep(this.ncTaskPlanTemplateRelationGridData);
            if (this.currentNcTaskPlanTemplateRelationGridData && this.currentNcTaskPlanTemplateRelationGridData.length > 0) {
                this.setRelationRecord(this.currentNcTaskPlanTemplateRelationGridData[0]);
            }
        }
        this.domain.relationDataEdited = false;
    }

    onNcTaskCodeValueChanged(e: ValueChangedEvent) {
		this.selectedRelation.taskCode = e.value.toUpperCase();
        this.domain.relationDataEdited = true;
	}

    onTaskDescValueChanged(e: ValueChangedEvent, options) {
        if (options?.data) {
            options.data.taskDesc = e.value;
            options.data.isEdited = "T";
            this.domain.relationDataEdited = true;
            this.dataGrid.getGridInstance().refresh();
        }
    }

    openNcTaskCodeFindForm(index?: number) {
        let formViewGridkey = index!=undefined ? this.dataGrid.getGridInstance().getKeyByRowIndex(index) : {};
        if(!this.domain.relationDataEdited || lodash.isEqual(formViewGridkey, this.selectedRelation)) {
            this.multiSelectFormViewFindForm = true;
            if (index != undefined) {
                if (!this.domain.relationDataEdited) {
                    this.setRelationRecord(formViewGridkey);
                } else if (!lodash.isEqual(formViewGridkey, this.selectedRelation)) {
                    this.multiSelectFormViewFindForm = false;
                    return;
                }
                this.multiSelectFormViewFindForm = false;
            }
            this.ncTaskCodeFindForm.loadComponent()
                .then( component => {
                    component.showFindForm(this.multiSelectFormViewFindForm);
                });
        }
    }

    ncTaskCodeGridClickOK(rows: NcTaskCodeFindFormEvent) {
        if (this.multiSelectFormViewFindForm && this.isValidForMultipleInsert(rows)) {
            this.saveNcTaskPlanTemplateLower(rows);
        } else {
            this.selectedRelation.taskCode = rows[0].taskCode;
            this.selectedRelation.taskDesc = rows[0].taskDesc;
            this.selectedRelation.skillLevel = rows[0].skillLevel;
            this.selectedRelation.preventPriorTaskEditSeq = rows[0].preventPriorTaskEditSeq;
            this.selectedRelation.taskPlanType = rows[0].taskPlanType;
            this.selectedRelation.attachGrpTaskPlan = rows[0].attachGrpTaskPlan;
            this.selectedRelation.memoText = rows[0].memoText;
            this.memoText = rows[0].memoText;
            this.selectedRelation.businessUnit = this.userData.businessUnit;
            this.selectedRelation.origBusinessUnit = rows[0].businessUnit;
            this.domain.relationDataEdited = true;
        }
    }

    onAssignToValueChanged(e: ValueChangedEvent) {
		this.selectedRelation.assignTo = e.value;
        this.domain.relationDataEdited = true;
	}

    openAssignToFindForm(index?: number) {
        let formViewGridkey = index!=undefined ? this.dataGrid.getGridInstance().getKeyByRowIndex(index) : {};
        if(this.domain.relationDataEdited && !lodash.isEqual(formViewGridkey, this.selectedRelation)) {
            return;
        }
        if(!this.domain.relationDataEdited || lodash.isEqual(formViewGridkey, this.selectedRelation)) {
            if (!this.domain.relationDataEdited) {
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
            this.domain.relationDataEdited = true;
            this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        }
    }

    validationCheck() {
        if (!this.record.templateName || !this.record.templateName.trim()) {
            this.messageDialogBoxService.show(this.lang().INVALID_TASK_PLAN_TEMPLATE, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus('templateName');
            });
            return true;
        }
        return false;
    }

    saveData() {
        if (!this.validationCheck()) {
            let params: SaveNcTaskPlanTemplateUpperDTO = {
                "ncTaskPlanTemplateUppPk": this.record.ncTaskPlanTemplateUppPk,
                "templateUlsn":            this.record.templateUlsn,
                "templateName":            this.record.templateName,
                "templateDesc":            this.record.templateDesc,
                "businessUnit":            this.userData.businessUnit,
                "LastQueriedTemplateName": this.domain.queryData.templateName,
                "LastQueriedTemplateDesc": this.domain.queryData.templateDesc,
            };
            this.ncTaskPlanTemplateFormViewService.saveTaskPlanUpperData(params)
                .subscribe(data => {
                    $log.info('saveUpdateNcTaskPlanTemplate: ', data);
                    if (data.message) {
                        let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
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

    filterBy(record: NcTaskPlanTemplateUpper, item: NcTaskPlanTemplateUpper) {
        return item?.ncTaskPlanTemplateUppPk == record?.ncTaskPlanTemplateUppPk;
    }

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if ((this.domain.relationDataEdited || this.domain.isRecordEdited()) && transitionInfo.goingToState != transitionInfo.leavingState) {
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

    recordChanged(record: NcTaskPlanTemplateUpper) {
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

    updateDmWhereUsedList(savedData: TaskPlanTemplateLowerDTO[]): void {
        const taskCodeSettings = this.ncTaskCodeAttachment.settings();
        this.ncTaskCodeAttachmentSettings = {
            ...taskCodeSettings,
            prevAttachGrp: taskCodeSettings.attachmentGrp,
            dmWhereUsedDTOList: []
        };
        for (let savedRow of savedData) {
            let prevRow = this.domain.ncTaskPlanTemplateRelationList?.find(row => row.templateLlsn == savedRow.templateLlsn);
            if (!prevRow || savedRow.attachGrpTaskPlan != prevRow.attachGrpTaskPlan) {
                this.ncTaskCodeAttachmentSettings.dmWhereUsedDTOList.push({
                    prevAttachGrp:  prevRow ? prevRow.attachGrpTaskPlan : 0,
                    attachmentGrp:  savedRow.attachGrpTaskPlan ?? 0,
                    moduleType:     this.ncTaskCodeAttachmentSettings.moduleType,
                    businessUnit:   savedRow.businessUnit,
                    critTaskSerial: savedRow.taskCode,
                    attachBarName:  "Corrective Action/Preventive Action Description",
                });
            }
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.ncTaskCodeAttachmentSettings],
            this.ncTaskCodeAttachment.attachmentService,
            this.ncTaskCodeAttachment.lang()
        );
    }
}
