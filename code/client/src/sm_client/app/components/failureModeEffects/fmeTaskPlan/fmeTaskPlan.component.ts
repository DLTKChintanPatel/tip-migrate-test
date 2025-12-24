'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FailureModeEffectsCommonController } from "../failureModeEffectsCommon.controller";
import { FmeTaskPlanService } from "./fmeTaskPlan.service";
import { ExtendedFmeRecord, FailureModeEffectsDomain } from "../failureModeEffects.domain";
import { FailureModeEffectsService } from "../failureModeEffects.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { FmeTypeDomain } from "../fmeAdministration/moduleSetup/fmeType/fmeType.domain";
import { GridComponent, gridSaveEditData } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { LinkedCaCreationParams, TipLinkedCaCreationPromptComponent } from '../../tipProcessComponents/tip-linked-ca-creation-prompt/tip-linked-ca-creation-prompt.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { DetectionControlFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/detectionControlFindForm/detectionControlFindForm.component';
import { PreventionControlFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/preventionControlFindForm/preventionControlFindForm.component';
import { FailureModeFindFormComponent, FailureModeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/failureModeFindForm/failureModeFindForm.component';
import { dateToFrmtDate, dateToFrmtDateDetailedCorrectHours, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { DetectionControlListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/detectionControlListRequestDTO.model';
import { PreventionControlListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/preventionControlListRequestDTO.model';
import { FailureModeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/failureModeListRequestDTO.model';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { AssigneeRecordDataDTO } from 'src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model';
import { FmeDetectionControl } from 'src/sm_client/app/common/dataservice/domain/fmeDetectionControl.model';
import { FmePreventionControl } from 'src/sm_client/app/common/dataservice/domain/fmePreventionControl.model';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { FmeTaskPlanListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeTaskPlanListRequestDTO.model';
import { FmeFailureMode } from 'src/sm_client/app/common/dataservice/domain/fmeFailureMode.model';
import { FmeTaskPlanSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeTaskPlanSaveRequestDTO.model';
import { FmeTaskPlanDTO } from 'src/sm_client/app/common/dataservice/dto/fmeTaskPlanDTO.model';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TaskPlanEmailRequestDTO } from 'src/sm_client/app/common/dataservice/dto/taskPlanEmailRequestDTO.model';
import { NcBaseDTO } from 'src/sm_client/app/common/dataservice/dto/ncBaseDTO.model';
import { FmeTypeHist } from 'src/sm_client/app/common/dataservice/domain/fmeTypeHist.model';
import { FmeSaveMemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeSaveMemoRequestDTO.model';
import { ColumnEditCellTemplateData } from 'devextreme/ui/data_grid';
import dxDataGrid from 'devextreme/ui/data_grid';
import { isNullOrEmpty, isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';
import { ReasonDateExtendedModalClosedEvent, TipTaskPlanCommonComponent } from '../../tipProcessComponents/tipTaskPlanCommon/tipTaskPlanCommon.component';
import TaskPlanUtil from 'src/sm_client/app/utils/taskPlan.util';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { DxTextBoxModule } from 'devextreme-angular';

@Component({
    selector: 'fme-task-plan',
    templateUrl: './fmeTaskPlan.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        TipZoomMemoFormComponent,
        TipLinkedCaCreationPromptComponent,
        DetectionControlFindFormComponent,
        PreventionControlFindFormComponent,
        FailureModeFindFormComponent,
        ReassigneeFindFormComponent,
        DxTextBoxModule,
        TipTaskPlanCommonComponent
    ]
})
export class FmeTaskPlanComponent extends FailureModeEffectsCommonController implements OnInit, OnDestroy, AfterViewInit {
    fmeTaskPlanGridContainer: string;
    fmeTaskPlanGridGenericName: string;
    fmeTaskPlanRecordsForCaGridContainer: string;
    fmeTaskPlanRecordsForCaGridGenericName: string;
    isModified: boolean;
    fmeRecord: ExtendedFmeRecord;
    detectionControlList: FmeDetectionControl[];
    preventionControlList: FmePreventionControl[];
    failureModeList: FmeFailureMode[];
    fmeTaskPlanRecordsForCaList: FmeTaskPlanDTO[];
    fmeTaskPlanGridData: FmeTaskPlanDTO[];
    originalFmeTaskPlanGridData: FmeTaskPlanDTO[];
    gridCanEdit: boolean;
    isScreenViewOnly: boolean;
    isTaskPlanRestrictToClose: boolean;
    enableFmeTaskPlanRecordsForCaOk: boolean;
    selectedFmeTaskPlanRowIndex: number;
    fmeTaskPlanGridConfig: TipGridConfig<FmeTaskPlanDTO>;
    fmeTaskPlanRecordsForCaGridConfig: TipGridConfig<FmeTaskPlanDTO>;
    loginIdFindFormClickIndex: number;
    rowIndexForFindForm: number;
    fmeTaskPlanGridHelper: GridHelper;
    fmeTaskPlanRecordsForCaGridHelper: GridHelper;
    editableColumns: string[] = [];
    isSaving: boolean = false;
    assignToChangedTaskPlanList: TaskPlanEmailRequestDTO = {fmeTaskPlans: []};
    fmeTaskPlanListBeforeSendingEmail: FmeTaskPlanDTO[] = [];

    @ViewChild('fmeTaskPlanGrid') fmeTaskPlanGridComponent: GridComponent;
    @ViewChild('fmeTaskPlanRecordsForCaGrid') fmeTaskPlanRecordsForCaGridComponent: GridComponent;

    linkedCaCreationPrompt = new LazyLoadedChildHelper<TipLinkedCaCreationPromptComponent>();
    reasonDateExtended: any;
    dateExtendedRecordIndex: number;
    isRowFocusedAfterWarning: boolean;
    @ViewChild(TipLinkedCaCreationPromptComponent) set linkedCaCreationPromptInit(element: TipLinkedCaCreationPromptComponent) {
        this.linkedCaCreationPrompt.componentSetter(element);
    }

    detectionControlFindForm = new LazyLoadedChildHelper<DetectionControlFindFormComponent>();
    @ViewChild(DetectionControlFindFormComponent) set detectionControlFindFormInit(element: DetectionControlFindFormComponent) {
        this.detectionControlFindForm.componentSetter(element);
    }

    preventionControlFindForm = new LazyLoadedChildHelper<PreventionControlFindFormComponent>();
    @ViewChild(PreventionControlFindFormComponent) set preventionControlFindFormInit(element: PreventionControlFindFormComponent) {
        this.preventionControlFindForm.componentSetter(element);
    }

    failureModeFindForm = new LazyLoadedChildHelper<FailureModeFindFormComponent>();
    @ViewChild(FailureModeFindFormComponent) set failureModeFindFormInit(element: FailureModeFindFormComponent) {
        this.failureModeFindForm.componentSetter(element);
    }

    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    @ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassignFindForm.componentSetter(element);
    }

    taskPlanCommon = new LazyLoadedChildHelper<TipTaskPlanCommonComponent>();
    @ViewChild(TipTaskPlanCommonComponent) set taskPlanCommonInit(element: TipTaskPlanCommonComponent) {
        this.taskPlanCommon.componentSetter(element);
    }

    constructor(public fmeTaskPlanService: FmeTaskPlanService, public domain: FailureModeEffectsDomain, public failureModeEffectsService: FailureModeEffectsService, public tipSharedService: TipSharedService, public notificationService: NotificationService, public fmeTypeDomain: FmeTypeDomain, router: Router) {
        super('fmeTaskPlan', failureModeEffectsService, domain, tipSharedService, notificationService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.fmeTaskPlanGridContainer = GRID_CONTAINERS_GENERIC_NAMES.FME_TASK_PLAN_GRID_CONTAINER;
        this.fmeTaskPlanGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.FME_TASK_PLAN_GRID_GENERIC_NAME;
        this.fmeTaskPlanRecordsForCaGridContainer = GRID_CONTAINERS_GENERIC_NAMES.FME_TASK_PLAN_RECORDS_FOR_CA_GRID_CONTAINER;
        this.fmeTaskPlanRecordsForCaGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.FME_TASK_PLAN_RECORDS_FOR_CA_GRID_GENERIC_NAME;

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.FME_RECORD_CHANGED, () => {
            if (this.isModified) {
                this.saveTaskPlans().then( () => {
                    this.isModified = false;
                    this.activate(true);
                });
            } else {
                this.activate(true);
            }
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.fmeTaskPlanGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.fmeTaskPlanGridContainer, this.fmeTaskPlanGridGenericName, this.fmeTaskPlanGridComponent.getGridInstance());
        this.fmeTaskPlanRecordsForCaGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.fmeTaskPlanRecordsForCaGridContainer,
            this.fmeTaskPlanRecordsForCaGridGenericName, this.fmeTaskPlanRecordsForCaGridComponent.getGridInstance());
        this.activate(false);
    }

    activate(isLockingFmeRecord?: boolean) {
        this.fmeRecord = this.domain.getFmeRecord();
        this.detectionControlList = [];
        this.preventionControlList = [];
        this.failureModeList = [];
        this.fmeTaskPlanRecordsForCaList = [];
        this.fmeTaskPlanGridData = [];
        this.originalFmeTaskPlanGridData = [];
        this.gridCanEdit = !this.isScreenReadOnly() && this.fmeRecord.fmeStatus === "WP";
        this.isScreenViewOnly = !this.gridCanEdit;
        this.isTaskPlanRestrictToClose = false;
        this.enableFmeTaskPlanRecordsForCaOk = false;
        this.isSaving = false;

        if (!this.isScreenViewOnly && this.domain.lockedSnInCurrentSession != this.fmeRecord.fmesn) {
            if(isLockingFmeRecord) {
                this.lockFme(this.fmeRecord.fmesn);
            }
            this.subscribeFmeRecord();
        }

        if (this.domain.fmeData.fmeType.restrictTaskCompletion === 'T' && (this.userData.loginId !== this.fmeRecord.fmeWhoResp)) {
            this.isTaskPlanRestrictToClose = true;
        }

        this.selectedFmeTaskPlanRowIndex = -1;

        let promises = [
            this.getDetectionControlList(),
            this.getPreventionControlList(),
            this.getFailureModeList(),
            this.loadFmeTaskPlanGrid()
        ];

        Promise.all([promises]).then(() => {
            if (!this.fmeTaskPlanGridConfig) {
                this.fmeTaskPlanGridConfig = this.getFmeTaskPlanGridConfig();
            }
            if (!this.fmeTaskPlanRecordsForCaGridConfig) {
                this.fmeTaskPlanRecordsForCaGridConfig = this.getFmeTaskPlanRecordsForCaGridConfig();
            }
        });
    }

    getFmeTaskPlanGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.fmeTaskPlanGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.fmeTaskPlanService.getFmeTaskPlanGridColumns( this.vari[0], this );
        this.editableColumns = GridHelper.getEditableColumns(gridConfig.columns);
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": this.gridCanEdit,
        };
        gridConfig.sorting =  {
            "mode": 'none'
        },
        gridConfig.allowColumnReordering = false;
        gridConfig.columnChooser = {
            "enabled": false
        };
        gridConfig.height = 580;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady( e );
            if (this.fmeTaskPlanGridData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && this.selectedFmeTaskPlanRowIndex < 1) {
                    this.selectedFmeTaskPlanRowIndex = 0;
                    e.component.selectRowsByIndexes([this.selectedFmeTaskPlanRowIndex]);
                }
            }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            if (e.parentType == "dataRow") {
                let limitLengthFields = [
                    'item', 'functions', 'requirements', 'effects', 'action', 'causes'
                ];
                if (limitLengthFields.indexOf(e.dataField) != -1) {
                    e.editorOptions.maxLength = 255;
                }
                let findFormAndSelectDataFields = [
                    "severity", "occurrence", "detection"
                ];
                let reEvalFields = ["reEvalSeverity", "reEvalOccurrence", "reEvalDetection"];
                let textBoxAndDateDataFields = [
                    "item", "functions", "requirements", "effects", "causes", "action",
                    "dateActionDue", "dateExtended", "klass"
                ];
                if([...findFormAndSelectDataFields, ...reEvalFields, ...textBoxAndDateDataFields].indexOf(e.dataField) != -1) {
                    e.editorOptions.onValueChanged = (args) => {
                        e.row.data[e.dataField] = args.value;
                        this.lockFmeRecord(this.fmeRecord.fmesn);
                        this.isModified = true;
                        e.row.data.isDateExtendedUpdated = e.dataField === "dateExtended" ? true : e.row.data.isDateExtendedUpdated;
                        e.setValue(args.value);
                        if(findFormAndSelectDataFields.indexOf(e.dataField) != -1) {
                            this.updateRpn(e.row.data);
                            e.component.cellValue(e.row.rowIndex, 'rpn', e.row.data.rpn);
                            e.component.cellValue(e.row.rowIndex, 'caRequired', e.row.data.caRequired);
                        }
                        if (reEvalFields.indexOf(e.dataField) != -1) {
                            this.updateReEvalRpn(e.row.data);
                            e.component.cellValue(e.row.rowIndex, 'reEvalRpn', e.row.data.reEvalRpn);
                        }

                        if (e.dataField == "dateActionDue" && !this.isScreenReadOnly() &&
                            e.row.data.dateActionDue && this.domain.getFmeType() &&
                            this.domain.getFmeType().reqTaskActionDueDate == 'T' && !args.value) {
                            e.row.data.assignTo = null;
                            this.clearEscalation(e.row.data);
                        }
                    }
                }
            }

            e.editorOptions.onFocusIn = () => {
                if (e.editorName === 'dxTextBox' && this.isModified) {
                    this.lockFmeRecord(this.fmeRecord.fmesn);
                }
            };
        };
        gridConfig.onEditingStart = ( e ) => {
            if (e.data && this.isTaskCompleted(e.data)) {
                e.cancel = true;
                return;
            }
            if ( e.data ) {
                let fmeType = this.domain.getFmeType();
                if (this.isTaskPlanningGridCellViewOnly(e.column.dataField, e.data, fmeType)) {
                    e.cancel = true;
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            //On grid data update this event is getting fired with null selected data
            if ( e.selectedRowKeys.length > 0 ) {
                let currentRow = e.component.getRowIndexByKey(e.selectedRowKeys[0]);
                if (( this.selectedFmeTaskPlanRowIndex !== currentRow ) && ( currentRow != -1 )) {
                    this.selectedFmeTaskPlanRowIndex = currentRow;
                    if (this.isModified) {
                        this.isModified = false;
                        e.component.saveEditData().then( () => {
                            this.saveTaskPlans().then( () => {
                                e.component.selectRowsByIndexes([currentRow]);
                            });
                        } );
                    }
                }
            }
        };
        gridConfig.onRowRemoved = ( e ) => {
            $log.info( 'onRowRemoved', e );
            gridSaveEditData( this.fmeTaskPlanGridContainer );
            this.isModified = true;
            this.saveTaskPlans();
        };

        gridConfig.onRowPrepared = ( e ) => {
            $log.info( 'rowPrepared', e );
            if ( e.rowType != 'data' ) {
                return;
            }

        };

        gridConfig.onCellClick = (e) => {
            GridHelper.addRemoveReadOnly(e, this.editableColumns, (data) => this.isTaskCompleted(data));
            e.component.selectRowsByIndexes([e.rowIndex]);
        };

        gridConfig.onRowUpdating = (e) => {
            $log.info('onRowUpdating', e);
            if (e.newData.assignTo && (e.oldData.assignTo != e.newData.assignTo)) {
                let params: NcBaseDTO = {
                    "loginId": e.newData.assignTo,
                    "businessUnit": this.userData.businessUnit
                };
                e.cancel = firstValueFrom(this.tipSharedService.angularDataService.validateAssignToData(params))
                    .then(data => {
                        if (data.message) {
                            if (data.message.includes("INVALID")) {
                                e.component.cancelEditData();
                                this.showMessageBox(data.message ? data.message : 'ENTER_VALID_LOGINID', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                    this.focusCellByTaskPlan("assignTo", e.key);
                                });
                                return Promise.resolve(true);
                            } else {
                                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                                return  Promise.resolve(true);
                            }
                        } else {
                            e.key.assignTo = e.newData.assignTo;
                            this.isModified = true;
                            this.lockFmeRecord(this.fmeRecord.fmesn);
                            return Promise.resolve(false);
                        }
                    }).catch(() => {
                        return Promise.resolve(true);
                    })
            } else {
                this.isModified = true;
                this.lockFmeRecord(this.fmeRecord.fmesn);
            }
        };

        gridConfig.onCellPrepared = (e) => {
            if (e.rowType == "data" && e.data) {
                GridHelper.addRemoveReadOnly(e, this.editableColumns, (data) => this.isTaskCompleted(data));
            }
        };

        gridConfig.customizeColumns = (columns) => {
            // Do nothing on purpose; this is to override the default grid behavior which breaks bands.
        };

        gridConfig.onFocusedCellChanged = (e) => {
            if ( this.isModified && !this.isSaving && (e.column.dataField === 'assignTo' || e.column.dataField === 'preventionControl'
                || e.column.dataField === 'failureMode' || e.column.dataField === 'detectionControl') ) {
                 this.autoSave(); // Auto-save without sending emails
            }
        };

        gridConfig.onKeyDown = (e) => {
            $log.info('onKeyDown', e.event.key);
            if (e.event.key == 'Enter' || e.event.key == 'Tab') {
                e.handled = true;
                if (!this.isSaving) {
                    this.saveButtonClick();
                }
            }
        };

        gridConfig.stateStoring = this.fmeTaskPlanGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.fmeTaskPlanRecordsForCaGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.hoverStateEnabled = true;
        return gridConfig;
    }

    isTaskPlanningGridCellViewOnly(dataField: string, data: FmeTaskPlanDTO, fmeType: FmeTypeHist) {
        let dateExtendedViewOnly = dataField == 'dateExtended' && !data.dateActionDue;
        let dateCompletedViewOnly = dataField == 'dateCompleted' && fmeType && fmeType.editTaskPlanDateComplete != 'T';
        let assignToViewOnly = dataField == 'assignTo' && !data.dateActionDue && fmeType && fmeType.reqTaskActionDueDate == 'T';
        return dateExtendedViewOnly || dateCompletedViewOnly || assignToViewOnly;
    }

    getFmeTaskPlanRecordsForCaGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.fmeTaskPlanRecordsForCaGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.fmeTaskPlanService.getTaskPlanRecordsForCaColumns(this.vari[0]);
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": false,
            "allowAdding":   false,
            "allowDeleting": false
        };
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.height = 400;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady( e );
        };

        gridConfig.onSelectionChanged = (e) => {
            this.enableFmeTaskPlanRecordsForCaOk = e.selectedRowsData.length > 0;
        };

        gridConfig.stateStoring = this.fmeTaskPlanRecordsForCaGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.fmeTaskPlanRecordsForCaGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    // Open FME Task Plan records for CA selection modal
    openFmeTaskPlanRecordsForCaModal () {
        let dataGrid = this.fmeTaskPlanGridComponent.getGridInstance();
        dataGrid.saveEditData().then(() => {
            this.saveTaskPlans().then(() => {
                this.fmeTaskPlanRecordsForCaList = this.fmeTaskPlanGridData.filter(record => !record.dateCompleted && record.caRequired == 'T' && !record.canumber);
                if (this.fmeTaskPlanRecordsForCaList.length > 1) {
                    this.enableFmeTaskPlanRecordsForCaOk = true;
                    showModal('#fmeTaskPlanRecordsForCa');
                    this.fmeTaskPlanRecordsForCaGridComponent.getGridInstance().selectRows(this.fmeTaskPlanRecordsForCaList, false);
                } else if (this.fmeTaskPlanRecordsForCaList.length) {
                    this.createCa();
                } else {
                    this.showMessageBox('THERE_ARE_NO_TASK_PLAN_RECORDS_WHERE_CA_REQUIRED_IS_CHECKED_BUT_NO_CA_IS_REFERENCED', this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        });
    }

    selectTaskPlanRecordsForCa () {
        this.createCa();
    }

    createCa() {
        let propertyMap = {
            "caPn":          "fmePn",
            "caPnRev":       "fmePnRev",
            "caSupplier":    "fmeSupplier",
            "siteCode":      "siteCode",
            "caContract":    "fmeContract",
            "caProject":     "fmeProject",
            "modLinkSn":     "fmesn",
            "caProgramCode": "fmeProgramcode",
            "caSummary":     "fmeSummary",
            "caSupPn":       "fmeSupPn",
            "mfgPartNumber": "mfgPartNumber",
        };
        let list = this.fmeTaskPlanRecordsForCaList.map(row => this.convertRowIntoLetter(row));
        let copiedRecord = lodash.cloneDeep(this.fmeRecord);
        copiedRecord.fmeTaskPlanGridData = this.fmeTaskPlanGridData;
        const selectedFmeTaskPlanForCa = this.fmeTaskPlanRecordsForCaGridComponent.getGridInstance().getSelectedRowsData();
        copiedRecord.fmeTaskPlanRecordsForCaList = selectedFmeTaskPlanForCa.length > 0
                                                    ? selectedFmeTaskPlanForCa
                                                    : this.fmeTaskPlanGridComponent.getGridInstance().getSelectedRowsData();
        Promise.all(list).then(lines => {
            let params: LinkedCaCreationParams = {
                "parentRecord":        copiedRecord,     //Object from where you want to copy data to CA identification
                "parentLines":         lines,       //Object(s) from where you want to copy data to CA Discrepancy
                "propertyMap":         new Map<string, string>(Object.entries(propertyMap)),      //Map which map properties of two module
                "currentModule":       'FME',           //Module in which you are currently in
                "letterFieldName":     'taskSequence',    //Filed name of letter eg: ncLetter, chLetter
                "allowLetterSelect":   true,     //If you want to create CA using multiple letter then true, else false
                "defaultLine":         null,     //allowLetterSelect is false than set the current line as default line
                "caDataField":         'fmenumber',       //casn or canumber in defaultLine/parentLines
                "moduleFk":            this.domain.getFmeType().fmeTypePk,
                "moduleRev":           this.domain.getFmeType().typeRev,
                "moduleName":          "FME",
                "moduleSn":            this.fmeRecord.fmesn,
                "screenName":          "fmeProcessing",
                "skipLetterSelection": true,
            };

            if (lines.length == 1) {
                params.allowLetterSelect = false;
                params.defaultLine = lines[0];
            }
            this.lockFme(this.fmeRecord.fmesn).then( data => {
                setTimeout(() => {
                    if (this.domain.lockedSnInCurrentSession == this.fmeRecord.fmesn && !this.domain.currentRecordLockedByOther) {
                        this.linkedCaCreationPrompt.loadComponent().then(component => {
                            component.openLinkedCaCreationPrompt(params);
                        });
                    } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                        this.showMessageBox("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                }, 0);
            });
        });
    }

    convertRowIntoLetter(row: FmeTaskPlanDTO) {
        let lines = [
            `<b>${this.getVariMessage('ITEM')}</b>`,
            row.item && row.item.trim() ? row.item : this.getVariMessage('NO_DATA'),
            `<b>${this.getVariMessage('FUNCTIONS')}</b>`,
            row.functions && row.functions.trim() ? row.functions : this.getVariMessage('NO_DATA'),
            `<b>${this.getVariMessage('REQUIREMENTS')}</b>`,
            row.requirements && row.requirements.trim() ? row.requirements : this.getVariMessage('NO_DATA'),
            `<b>${this.getVariMessage('FAILURE_MODE')}</b>`,
            row.failureMode && row.failureMode.trim() ? row.failureMode : this.getVariMessage('NO_DATA'),
            `<b>${this.getVariMessage('EFFECTS')}</b>`,
            row.effects && row.effects.trim() ? row.effects : this.getVariMessage('NO_DATA')
    ];
        let text = lines.join(`<br>${this.getVariMessage('DIVIDER')}<br>`);
        let params: FmeSaveMemoRequestDTO = {
            "module":       'FME',
            "businessUnit": row.businessUnit,
            "memoText":     text
        };
        return firstValueFrom(this.fmeTaskPlanService.fmeSaveMemo(params)).then(data => {
            return {
                "taskSequence":         row.taskSequence,
                "nclineMtsn":           data.mtsn,
                "businessUnit":         row.businessUnit,
                "defaultAttachmentGrp": 0
            };
        });
    }

    canCreateCa () {
        return !(this.isScreenViewOnly ||
                (this.domain.getFmeType() && this.domain.getFmeType().usingCaTrace != 'T') ||
                (this.domain.fmePwadmin && this.domain.fmePwadmin.allowCaDocumentCreation != 'T') ||
                (this.fmeRecord && this.fmeRecord.fmeStatus != 'WP'));
    }

    // FME Task Plan Grid Section
    updateRpn(row: FmeTaskPlanDTO) {
        let oldRpn = row.rpn;
        if (row.severity && row.occurrence && row.detection) {
            row.rpn = row.severity * row.occurrence * row.detection;
        } else {
            row.rpn = 0;
        }
        if (oldRpn != row.rpn && row.rpn > 0) {
            let fmeType = this.domain.getFmeType();
            if (fmeType && fmeType.usingCaTrace == 'T') {
                if (row.rpn >= fmeType.riskPriorityExtrThres) {
                    row.caRequired = fmeType.riskPriorityExtrCaReq;
                } else if (row.rpn >= fmeType.riskPriorityHighThres && row.rpn < fmeType.riskPriorityExtrThres) {
                    row.caRequired = fmeType.riskPriorityHighCaReq;
                } else if (row.rpn >= fmeType.riskPriorityMedThres && row.rpn < fmeType.riskPriorityHighThres) {
                    row.caRequired = fmeType.riskPriorityMedCaReq;
                } else {
                    row.caRequired = fmeType.riskPriorityLowCaReq;
                }
            }
        }
    }

    updateReEvalRpn(row: FmeTaskPlanDTO) {
        if (row.reEvalSeverity && row.reEvalOccurrence && row.reEvalDetection) {
            row.reEvalRpn = row.reEvalSeverity * row.reEvalOccurrence * row.reEvalDetection;
        } else {
            row.reEvalRpn = 0;
        }
    }

    clickDelete() {
        this.showMessageBox('DO_YOU_WISH_TO_DELETE_THIS_TASK_PLAN', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.lockFmeRecord(this.fmeRecord.fmesn);
                this.deleteTask();
            }
        });
    }

    deleteTask() {
        let dataGrid = this.fmeTaskPlanGridComponent.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        selectedRows.forEach(row => {
            let selectedRowIndex = this.fmeTaskPlanGridData.indexOf(row);
            this.fmeTaskPlanGridData.splice(selectedRowIndex, 1);
        });
        this.resequence();
        this.saveTaskPlans();
    }

    resequence() {
        this.fmeTaskPlanGridData.sort((first, second) => {
            if (first.taskSequence < second.taskSequence) {
                return -1;
            } else if (first.taskSequence > second.taskSequence) {
                return 1;
            } else {
                return 0;
            }
        });
    }

    clickComplete() {
        let row: FmeTaskPlanDTO = this.getSelectedRow();
        if (row) {
            let promise = Promise.resolve(true);
            if (!row.dateCompleted) {
                promise = this.validateTaskPlan(row);
            }
            promise.then(success => {
                if (success) {
                    this.lockFmeRecord(this.fmeRecord.fmesn);
                    row.taskReopening = row.taskComplete;
                    row.taskCompleting = row.taskComplete == 'F' ? 'T' : 'F';
                    this.saveTaskPlans();
                }
            });
        }
    }

    findFailureMode(failureMode: string) {
        return this.failureModeList.find(item => item.failureMode == failureMode);
    }

    findDetectionControl(detectionControl: string) {
        return this.detectionControlList.find(item => item.detectionControl == detectionControl);
    }

    findPreventionControl(preventionControl: string) {
        return this.preventionControlList.find(item => item.preventionControl == preventionControl);
    }

    focusCellByTaskPlan(field: string, taskPlan: FmeTaskPlanDTO) {
        let dataGrid = this.fmeTaskPlanGridComponent.getGridInstance();
        let rowIndex = dataGrid.getRowIndexByKey(taskPlan);
        if (rowIndex >= 0) {
            this.isRowFocusedAfterWarning = true;
            //After executing next two lines, the onSelectionChanged event triggers. To prevent re-calling saveTasPlans from onSelectionChanged, we use the isRowFocusedAfterWarning flag.
            dataGrid.clearSelection();
            dataGrid.selectRows([taskPlan], false);
            this.isRowFocusedAfterWarning = false;
            dataGrid.focus(dataGrid.getCellElement(rowIndex, field));
            dataGrid.editCell(rowIndex, field);
        }
    }

    validateFailureMode(taskPlan: FmeTaskPlanDTO) {
        return new Promise((resolve, reject) => {
            let fmeType = this.domain.getFmeType();
            if (fmeType) {
                if (fmeType.failureModeVal == 'V') {
                    let failureMode = this.findFailureMode(taskPlan.failureMode);
                    if (failureMode && failureMode.RStatus == 'A') {
                        resolve(true);
                    } else {
                        this.showMessageBox('PLEASE_ENTER_A_VALID_FAILURE_MODE_BEFORE_CONTINUING', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            setTimeout(() => {
                                this.focusCellByTaskPlan("failureMode", taskPlan);
                                resolve(false);
                            }, 100);
                        });
                    }
                } else if (fmeType.failureModeVal == 'L') {
                    let failureMode = this.findFailureMode(taskPlan.failureMode);
                    if (failureMode && failureMode.RStatus == 'A') {
                        resolve(true);
                    } else {
                        this.showMessageBox('THE_FAILURE_MODE_ENTRY_IS_NOT_ON_FILE_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                resolve(true);
                            } else {
                                setTimeout(() => {
                                    this.focusCellByTaskPlan("failureMode", taskPlan);
                                    resolve(false);
                                }, 100);
                            }
                        });
                    }
                } else if (fmeType.failureModeVal == 'N') {
                    if (taskPlan.failureMode && taskPlan.failureMode != '') {
                        let failureMode = this.findFailureMode(taskPlan.failureMode);
                        if (failureMode && failureMode.RStatus == 'A') {
                            resolve(true);
                        } else {
                            this.showMessageBox('PLEASE_ENTER_A_VALID_FAILURE_MODE_BEFORE_CONTINUING', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                setTimeout(() => {
                                    this.focusCellByTaskPlan("failureMode", taskPlan);
                                    resolve(false);
                                }, 100);
                            });
                        }
                    } else {
                        resolve(true);
                    }
                } else {
                    resolve(true);
                }
            }
        });
    }

    validateDetectionControl(taskPlan: FmeTaskPlanDTO) {
        return new Promise((resolve, reject) => {
            let fmeType = this.domain.getFmeType();
            if (fmeType) {
                if (fmeType.detectionControlVal == 'V') {
                    let detectionControl = this.findDetectionControl(taskPlan.detectionControl);
                    if (detectionControl && detectionControl.RStatus == 'A') {
                        resolve(true);
                    } else {
                        this.showMessageBox('PLEASE_ENTER_A_VALID_DETECTION_CONTROL_BEFORE_CONTINUING', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            setTimeout(() => {
                                this.focusCellByTaskPlan("detectionControl", taskPlan);
                                resolve(false);
                            }, 100);
                        });
                    }
                } else if (fmeType.detectionControlVal == 'L') {
                    let detectionControl = this.findDetectionControl(taskPlan.detectionControl);
                    if (detectionControl && detectionControl.RStatus == 'A') {
                        resolve(true);
                    } else {
                        this.showMessageBox('THE_DETECTION_CONTROL_ENTRY_IS_NOT_ON_FILE_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                resolve(true);
                            } else {
                                setTimeout(() => {
                                    this.focusCellByTaskPlan("detectionControl", taskPlan);
                                    resolve(false);
                                }, 100);
                            }
                        });
                    }
                } else if (fmeType.detectionControlVal == 'N') {
                    if (taskPlan.detectionControl && taskPlan.detectionControl != '') {
                        let detectionControl = this.findDetectionControl(taskPlan.detectionControl);
                        if (detectionControl && detectionControl.RStatus == 'A') {
                            resolve(true);
                        } else {
                            this.showMessageBox('PLEASE_ENTER_A_VALID_DETECTION_CONTROL_BEFORE_CONTINUING', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                setTimeout(() => {
                                    this.focusCellByTaskPlan("detectionControl", taskPlan);
                                    resolve(false);
                                }, 100);
                            });
                        }
                    } else {
                        resolve(true);
                    }
                } else {
                    resolve(true);
                }
            }
        });
    }

    validatePreventionControl(taskPlan: FmeTaskPlanDTO) {
        return new Promise((resolve, reject) => {
            let fmeType = this.domain.getFmeType();
            if (fmeType) {
                if (fmeType.preventionControlVal == 'V') {
                    let preventionControl = this.findPreventionControl(taskPlan.preventionControl);
                    if (preventionControl && preventionControl.RStatus == 'A') {
                        resolve(true);
                    } else {
                        this.showMessageBox('PLEASE_ENTER_A_VALID_PREVENTION_CONTROL_BEFORE_CONTINUING', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            setTimeout(() => {
                                this.focusCellByTaskPlan("preventionControl", taskPlan);
                                resolve(false);
                            }, 100);
                        });
                    }
                } else if (fmeType.preventionControlVal == 'L') {
                    let preventionControl = this.findPreventionControl(taskPlan.preventionControl);
                    if (preventionControl && preventionControl.RStatus == 'A') {
                        resolve(true);
                    } else {
                        this.showMessageBox('THE_PREVENTION_CONTROL_ENTRY_IS_NOT_ON_FILE_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                resolve(true);
                            } else {
                                setTimeout(() => {
                                    this.focusCellByTaskPlan("preventionControl", taskPlan);
                                    resolve(false);
                                }, 100);
                            }
                        });
                    }
                } else if (fmeType.preventionControlVal == 'N') {
                    if (taskPlan.preventionControl && taskPlan.preventionControl != '') {
                        let preventionControl = this.findPreventionControl(taskPlan.preventionControl);
                        if (preventionControl && preventionControl.RStatus == 'A') {
                            resolve(true);
                        } else {
                            this.showMessageBox('PLEASE_ENTER_A_VALID_PREVENTION_CONTROL_BEFORE_CONTINUING', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                setTimeout(() => {
                                    this.focusCellByTaskPlan("preventionControl", taskPlan);
                                    resolve(false);
                                }, 100);
                            });
                        }
                    } else {
                        resolve(true);
                    }
                } else {
                    resolve(true);
                }
            }
        });
    }

    validateCaRequired(taskPlan: FmeTaskPlanDTO) {
        return new Promise((resolve, reject) => {
            let fmeType = this.domain.getFmeType();
            if (fmeType) {
                if (taskPlan.caRequired == 'T' && fmeType.usingCaTrace == 'T') {
                    if (!taskPlan.canumber) {
                        if (fmeType.alwTaskPlanCompleteWoCa == 'P') {
                            this.showMessageBox('A_CA_IS_REQUIRED_FOR_THIS_TASK_PLAN_ROW_AND_NO_CA_HAS_BEEN_CREATED', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                resolve(false);
                            });
                        } else if (fmeType.alwTaskPlanCompleteWoCa == 'M') {
                            this.showMessageBox('A_CA_IS_REQUIRED_FOR_THIS_TASK_PLAN_ROW_AND_NO_CA_HAS_BEEN_CREATED_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                                resolve(choice == this.enums.MESSAGE_DIALOG_BOX.YES);
                            });
                        } else {
                            resolve(true);
                        }
                    } else {
                        resolve(true);
                    }
                } else {
                    resolve(true);
                }
            } else {
                resolve(true);
            }
        });
    }

    validateCaClosed(taskPlan: FmeTaskPlanDTO) {
        return new Promise((resolve, reject) => {
            let fmeType = this.domain.getFmeType();
            if (fmeType) {
                if (taskPlan.canumber) {
                    if (taskPlan.caStatus != 'CLS') {
                        if (fmeType.reqClsCaForTaskPlanComp == 'P') {
                            this.showMessageBox('CA_LINKED_TO_THIS_TASK_PLAN_ROW_IS_NOT_CLOSED', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                resolve(false);
                            });
                        } else if (fmeType.reqClsCaForTaskPlanComp == 'M') {
                            this.showMessageBox('A_CA_LINKED_TO_THIS_TASK_PLAN_ROW_IS_NOT_CLOSED_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                                resolve(choice == this.enums.MESSAGE_DIALOG_BOX.YES);
                            });
                        } else {
                            resolve(true);
                        }
                    } else {
                        resolve(true);
                    }
                } else {
                    resolve(true);
                }
            } else {
                resolve(true);
            }
        });
    }

    validateReEvalRpn(taskPlan: FmeTaskPlanDTO) {
        return new Promise<boolean>((resolve, reject) => {
            let fmeType = this.domain.getFmeType();
            if (fmeType) {
                if (taskPlan.reEvalRpn && taskPlan.reEvalRpn > fmeType.specifiedRpn && fmeType.specifiedRpn > 0) {
                    if (fmeType.limitTaskPlanComplete == 'P') {
                        this.showMessageBox('THE_RE_EVALUATION_RPN_VALUE_IS_GREATER_THAN_SPECIFIED_AND_THE_TASK_ROW_CANNOT_BE_COMPLETED', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            resolve(false);
                        });
                    } else if (fmeType.limitTaskPlanComplete == 'M') {
                        this.showMessageBox('THE_TASK_PLAN_ROW_RE_EVALUATION_RPN_IS_GREATER_THAN_SPECIFIED_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                            resolve(choice == this.enums.MESSAGE_DIALOG_BOX.YES);
                        });
                    } else {
                        resolve(true);
                    }
                } else {
                    resolve(true);
                }
            } else {
                resolve(true);
            }
        });
    }

    validateRestrictTaskComplete(taskPlan: FmeTaskPlanDTO) {
        return new Promise((resolve, reject) => {
            let fmeType = this.domain.getFmeType();
            if (fmeType) {
                if (fmeType.restrictTaskCompletion == 'T' && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, taskPlan.assignTo, this.enums.MODULE_NAME.FME)) {
                    this.showMessageBox('RESTRICT_TASK_PLAN_TO_ASSIGN_TO_LOGIN_ID', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        resolve(false);
                    });
                } else {
                    resolve(true);
                }
            } else {
                resolve(true);
            }
        });
    }

    validateTaskPlan(taskPlan: FmeTaskPlanDTO) {
        return new Promise<boolean>((resolve, reject) => {
            this.validateRestrictTaskComplete(taskPlan).then(success => {
                if (success) {
                    this.validateFailureMode(taskPlan).then(success => {
                        if (success) {
                            this.validateDetectionControl(taskPlan).then(success => {
                                if (success) {
                                    this.validatePreventionControl(taskPlan).then(success => {
                                        if (success) {
                                            this.validateCaRequired(taskPlan).then(success => {
                                                if (success) {
                                                    this.validateCaClosed(taskPlan).then(success => {
                                                        if (success) {
                                                            this.validateReEvalRpn(taskPlan).then(success => {
                                                                resolve(success);
                                                            });
                                                        } else {
                                                            resolve(false);
                                                        }
                                                    });
                                                } else {
                                                    resolve(false);
                                                }
                                            });
                                        } else {
                                            resolve(false);
                                        }
                                    });
                                } else {
                                    resolve(false);
                                }
                            });
                        } else {
                            resolve(false);
                        }
                    });
                } else {
                    resolve(false);
                }
            });
        });
    }

    getAllDateFieldsOfFmeTaskPlan() {
        return [ 'dateCompleted', 'dateModified', 'dateActionDue', 'dateExtended', 'nextEscDate', 'lastEscDate' ];
    }

    // Format date fields in task plans for saving
    formatTaskPlanDatesToString(taskPlan: FmeTaskPlanDTO) {
        if (taskPlan) {
            this.getAllDateFieldsOfFmeTaskPlan().forEach(dateField => {
                taskPlan[dateField] = taskPlan[dateField] ? dateToFrmtDateDetailedCorrectHours(taskPlan[dateField]) : null;
            });
        }
    }

    // Format date fields in task plans for UI
    formatTaskPlanStringToDate(taskPlan: FmeTaskPlanDTO) {
        if (taskPlan) {
            this.getAllDateFieldsOfFmeTaskPlan().forEach(dateField => {
                taskPlan[dateField] = taskPlan[dateField] ? frmtDateToDate(taskPlan[dateField]) : null;
            });
        }
    }

    dateExtendedValidation(): boolean {
        let isDateExtendedUpdated = false;
        let index = -1;
        for (let i = 0;i < this.fmeTaskPlanGridData.length;i++) {
            if (this.fmeTaskPlanGridData[i].dateExtended && this.fmeTaskPlanGridData[i].dateActionDue) {
                let dateExtended = frmtDateToDate(lodash.clone(this.fmeTaskPlanGridData[i].dateExtended));
                let dateActionDue = frmtDateToDate(lodash.clone(this.fmeTaskPlanGridData[i].dateActionDue));
                if (dateExtended < dateActionDue) {
                    this.warningMessage = this.getVariMessage("DATE_EXTENDED_LOWER_THAN_DATE_ACTION_DUE_FOR_LINE") + " " + this.fmeTaskPlanGridData[i].taskSequence;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    setTimeout( ()=> {
                        this.focusCellByTaskPlan("dateExtended", this.fmeTaskPlanGridData[i]);
                    })
                    return false;
                }
            }
            if (isNullOrUndefined(this.fmeTaskPlanGridData[i].fmeTaskPlanPk)) {
                if (this.fmeTaskPlanGridData[i].dateExtended && this.fmeTaskPlanGridData[i].isDateExtendedUpdated) {
                    isDateExtendedUpdated = true;
                    index = i;
                }
            } else {
                let fmeTaskPlanPk = this.fmeTaskPlanGridData[i].fmeTaskPlanPk;
                index = this.originalFmeTaskPlanGridData.findIndex(taskPlan => taskPlan.fmeTaskPlanPk == fmeTaskPlanPk);
                if (index == -1 || !this.fmeTaskPlanGridData[i].isDateExtendedUpdated) {
                    continue;
                }
                let dateExtendedValue = this.originalFmeTaskPlanGridData[index].dateExtended ? dateToFrmtDate(new Date(this.originalFmeTaskPlanGridData[index].dateExtended)) : null;
                let updatedDateExtendedValue = this.fmeTaskPlanGridData[i].dateExtended ? dateToFrmtDate(new Date(this.fmeTaskPlanGridData[i].dateExtended)) : null;
                if (updatedDateExtendedValue && (dateExtendedValue != updatedDateExtendedValue)) {
                    isDateExtendedUpdated = true;
                    break;
                }
            }
        }
        if (this.domain.fmeData.fmeType.requireCommentOnDateExtended == 'T' && isDateExtendedUpdated) {
            this.dateExtendedRecordIndex = index;
            this.reasonDateExtended = '';
            this.taskPlanCommon.loadComponent().then((element) => {
                element.showReasonDateExtendedCommentModal();
            });
            return false;
        }
        return true;
    }

    reasonDateExtendedModalClosed(reasonDateExtendedModalEvent: ReasonDateExtendedModalClosedEvent): void {
        if (reasonDateExtendedModalEvent.okClicked) {
            this.fmeTaskPlanGridData[this.dateExtendedRecordIndex].reasonDateExtended = reasonDateExtendedModalEvent.reason;
            this.fmeTaskPlanGridData[this.dateExtendedRecordIndex].isDateExtendedUpdated = false;
            this.saveTaskPlans();
        } else {
            this.focusCellByTaskPlan("dateExtended", this.fmeTaskPlanGridData[this.dateExtendedRecordIndex]);
            this.selectedFmeTaskPlanRowIndex = this.dateExtendedRecordIndex;
        }
    }

    saveTaskPlans(isSaveButtonClicked: boolean = false): Promise<boolean> {
        if(!this.dateExtendedValidation()) {
            return Promise.resolve(false);
        }

        if (this.isSaving) {
            // Prevent concurrent saveTaskPlans calls
            return Promise.resolve(false);
        }

        this.isSaving = true;
        let request: FmeTaskPlanSaveRequestDTO = {
            "fmesn":              this.fmeRecord.fmesn,
            "loginId":            this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
            "recordBusinessUnit": this.fmeRecord.businessUnit,
            "fmeTaskPlans":       lodash.cloneDeep(this.fmeTaskPlanGridData)
        };

        request.fmeTaskPlans.forEach(taskPlan => this.formatTaskPlanDatesToString(taskPlan));

        return firstValueFrom(this.fmeTaskPlanService.saveFmeTaskPlans(request)).then(data => {
            this.isSaving = false;
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            } else {
                this.isModified = false;
                this.fmeTaskPlanGridData.splice(0, this.fmeTaskPlanGridData.length, ...(data.fmeTaskPlanList ? data.fmeTaskPlanList : []));
                this.resequence();
                this.originalFmeTaskPlanGridData = lodash.cloneDeep(this.fmeTaskPlanGridData);
                this.unlockFme(this.fmeRecord.fmesn);

                // Only send emails when user explicitly clicks Save button
                if (isSaveButtonClicked) {
                    this.sendFmeTaskPlanAssigneeEmail();
                }

                return true;
            }
        }).catch(error => {
            this.isSaving = false;
            throw error;
        });
    }

    // Auto-save without sending emails
    autoSave(): void {
        let dataGrid: dxDataGrid = this.fmeTaskPlanGridComponent.getGridInstance();
        dataGrid.saveEditData().then(() => {
            this.saveTaskPlans(false);
        });
    }

    // Get Detection Control list
    getDetectionControlList() {
        let params: DetectionControlListRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.tipSharedService.angularDataService.getDetectionControlList(params)).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.detectionControlList = data.detectionControlList ? data.detectionControlList : [];
            }
        });
    }

    // Get Prevention Control list
    getPreventionControlList() {
        let params: PreventionControlListRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.tipSharedService.angularDataService.getPreventionControlList(params)).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.preventionControlList = data.preventionControlList ? data.preventionControlList : [];
            }
        });
    }

    // Get Failure Mode list
    getFailureModeList() {
        let params: FailureModeListRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.tipSharedService.angularDataService.getFailureModeList(params)).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.failureModeList = data.failureModeList ? data.failureModeList : [];
            }
        });
    }

    // Explicit save button click - sends emails
    saveButtonClick() {
        if (this.isSaving) {
            return;
        }

        let dataGrid = this.fmeTaskPlanGridComponent.getGridInstance();
        dataGrid.saveEditData().then(() => {
            this.validateDateActionDue().then(success => {
                if (success) {
                    this.saveTaskPlans(true); // true = send emails
                }
            });
        });
    }

    cancelAndNavBack() {
        this.isModified = false;
        this.fmeTaskPlanGridData.forEach(item => {
            let foundItem = this.originalFmeTaskPlanGridData.find(item1 => item1.fmeTaskPlanPk == item.fmeTaskPlanPk);
            if (foundItem) {
                foundItem.revision = item.revision;
            }
        });
        this.fmeTaskPlanGridData.splice(0, this.fmeTaskPlanGridData.length, ...lodash.cloneDeep(this.originalFmeTaskPlanGridData));
        this.saveTaskPlans().then(() => {
            this.navBackToFmeProcessing();
        });
    }

    closeAndNavBack() {
		if (this.isModified) {
			this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK);
		} else {
			this.navBackToFmeProcessing();
		}
	}

    getLastSequence() {
        let lastSequence = 0;
        this.fmeTaskPlanGridData.forEach(task => lastSequence = Math.max(task.taskSequence, lastSequence));
        return lastSequence;
    }

    insertTask() {
        let nullFields = [
            "dateCompleted", "completedBy", "dateModified",
            "assignTo", "dateActionDue", "dateExtended", "extendedBy", "nextEscDate", "lastEscLoginid",
            "item", "functions", "requirements", "failureMode", "severity", "causes", "preventionControl",
            "occurrence", "detectionControl", "detection", "canumber", "action", "reEvalSeverity",
            "reEvalOccurrence", "reEvalDetection", "klass"
        ];

        let taskObject = {
            "fmesn":        this.fmeRecord.fmesn,
            "businessUnit": this.userData.businessUnit,
            "rpn":          0,
            "reEvalRpn":    0,
            "whoModified":  this.userData.loginId,
            "taskSequence": this.getLastSequence() + 1,
            "taskComplete": "F",
            "existInDb":    "F",
            "occurrence":   0,
            "daysRequired": 0,
            "caRequired":   "F",
            "tpsn":         0,
            "revision":     0,
            "escsn":        1,
            "reasonDateExtended": ''
        };

        nullFields.forEach(field => {
            taskObject[field] = null;
        });
        this.fmeTaskPlanGridData.push(taskObject);
        this.selectedFmeTaskPlanRowIndex = this.fmeTaskPlanGridData.length - 1;
        setTimeout(() => {
            this.fmeTaskPlanGridComponent.getGridInstance().selectRowsByIndexes([this.selectedFmeTaskPlanRowIndex]);
        }, 100);
        this.lockFmeRecord(this.fmeRecord.fmesn);
    }

    isEditCaRequiredAllowed () {
        return this.domain.fmePwadmin && this.domain.fmePwadmin.alwOverrideCaReq == 'T' && this.domain.fmePwadmin.allowCaDocumentCreation == 'T' &&
                (this.domain.getFmeType() && this.domain.getFmeType().usingCaTrace == 'T');
    }

    getRpnColor(rpn: number) {
        let fmeType = this.domain.getFmeType();
        if (fmeType && fmeType.riskPriorityExtrThres && fmeType.riskPriorityHighThres && fmeType.riskPriorityMedThres
                && fmeType.riskPriorityExtrColor && fmeType.riskPriorityHighColor
                && fmeType.riskPriorityMedColor && fmeType.riskPriorityLowColor) {
            if (rpn >= fmeType.riskPriorityExtrThres) {
                return fmeType.riskPriorityExtrColor;
            } else if (rpn >= fmeType.riskPriorityHighThres && rpn < fmeType.riskPriorityExtrThres) {
                return fmeType.riskPriorityHighColor;
            } else if (rpn >= fmeType.riskPriorityMedThres && rpn < fmeType.riskPriorityHighThres) {
                return fmeType.riskPriorityMedColor;
            } else if (rpn < fmeType.riskPriorityMedThres) {
                return fmeType.riskPriorityLowColor;
            } else {
                return '#00ff00';
            }
        } else {
            return '#00ff00';
        }
    }

    findLastSequenceNumber() {
        let sequences = [];
        this.fmeTaskPlanGridData.forEach(element => {
            sequences.push(element.taskSequence);
        });
        return sequences.length > 0 ? Math.max.apply(null, sequences) : 0;
    }

    getSelectedRow(): FmeTaskPlanDTO {
        let row: FmeTaskPlanDTO = this.fmeTaskPlanGridComponent.getGridInstance().getSelectedRowsData()[0];
        return row;
    }

    navBackToFmeProcessing() {
        this.navigate(['/app/failuremodeeffects/fmeprocessing']);
    }

    loadFmeTaskPlanGrid() {
        let params: FmeTaskPlanListRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "fmesn":        this.fmeRecord.fmesn
        };
        return firstValueFrom(this.fmeTaskPlanService.getFmeTaskPlanList(params)).then(data => {
            $log.info( 'Received: ', data );
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let newFmeTaskPlanGridData = lodash.sortBy(data.fmeTaskPlanList, 'taskSequence');
                newFmeTaskPlanGridData.forEach(taskPlan => this.formatTaskPlanStringToDate(taskPlan));
                this.fmeTaskPlanGridData.splice(0, this.fmeTaskPlanGridData.length, ...newFmeTaskPlanGridData);
                this.originalFmeTaskPlanGridData.splice(0, this.originalFmeTaskPlanGridData.length, ...lodash.cloneDeep(newFmeTaskPlanGridData));
                this.fmeTaskPlanGridData.forEach(row => this.updateRpn(row));
                this.fmeTaskPlanGridData.forEach(row => this.updateReEvalRpn(row));
                this.fmeTaskPlanListBeforeSendingEmail = lodash.cloneDeep(this.fmeTaskPlanGridData);
            }
        });
    }

    openPersonApprovalGroupModal(index: number) {
        this.loginIdFindFormClickIndex = index;
        let supplierRestObj = this.getRestrictSupplierParamInfoObj(this.domain.getFmeRecord().fmeSupplier, this.domain.getFmeRecord().siteCode, true, true, true);
        this.reassignFindForm.loadComponent().then((element) => {
            element.showPersonApprovalFindForm(false, supplierRestObj);
        });
    }

    approvalGroupFindFormGridClickOK(rows: AssigneeRecordDataDTO[]) {
        this.isModified = true;
        this.lockFmeRecord(this.fmeRecord.fmesn);
        let datagrid = this.fmeTaskPlanGridComponent.getGridInstance();
        let key = datagrid.getKeyByRowIndex(this.loginIdFindFormClickIndex);
        if (rows && rows[0]) {
            let index = this.fmeTaskPlanGridData.findIndex(row => row.fmeTaskPlanPk === key.fmeTaskPlanPk);
            if (index > -1) {
                if (rows[0].apprGrp || rows[0].description) {
                    this.fmeTaskPlanGridData[index].assignTo = rows[0].apprGrp;
                } else if (rows[0].loginId) {
                    this.fmeTaskPlanGridData[index].assignTo = rows[0].loginId;
                }
            }
        }
    }

    openDetectionControlFindForm(rowIndex: number) {
        this.rowIndexForFindForm = rowIndex;
        this.detectionControlFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    detectionControlFindFormGridClickOK(data: FmeDetectionControl[]) {
        if (data && data.length > 0) {
            let rows = this.fmeTaskPlanGridComponent.getGridInstance().getVisibleRows();
            if (this.rowIndexForFindForm >= 0 && this.rowIndexForFindForm < rows.length) {
                this.isModified = true;
                rows[this.rowIndexForFindForm].data.detectionControl = data[0].detectionControl;
                this.lockFmeRecord(this.fmeRecord.fmesn);
            }
        }
    }

    openPreventionControlFindForm(rowIndex: number) {
        this.rowIndexForFindForm = rowIndex;
        this.preventionControlFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    preventionControlFindFormGridClickOK(data: FmePreventionControl[]) {
        if (data && data.length > 0) {
            let rows = this.fmeTaskPlanGridComponent.getGridInstance().getVisibleRows();
            if (this.rowIndexForFindForm >= 0 && this.rowIndexForFindForm < rows.length) {
                this.isModified = true;
                rows[this.rowIndexForFindForm].data.preventionControl = data[0].preventionControl;
                this.lockFmeRecord(this.fmeRecord.fmesn);
            }
        }
    }

    openFailureModeFindForm(rowIndex: number) {
        this.rowIndexForFindForm = rowIndex;
        this.failureModeFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    failureModeFindFormGridClickOK(data: FailureModeFindFormEvent) {
        if (data && data.length > 0) {
            let rows = this.fmeTaskPlanGridComponent.getGridInstance().getVisibleRows();
            if (this.rowIndexForFindForm >= 0 && this.rowIndexForFindForm < rows.length) {
                this.isModified = true;
                rows[this.rowIndexForFindForm].data.failureMode = data[0].failureMode;
                this.lockFmeRecord(this.fmeRecord.fmesn);
            }
        }
    }

    validateDateActionDue () {
        return new Promise((resolve, reject) => {
            let fmeType = this.domain.getFmeType();
            if (fmeType && fmeType.reqTaskActionDueDate == 'T') {
                let taskPlans = this.fmeTaskPlanGridData.filter(item => item.assignTo && !item.dateActionDue);
                if (taskPlans.length > 0) {
                    let itemString = taskPlans.map(item => item.item || `${item.taskSequence}`).join(', ');
                    this.messageDialogBoxService.show(this.getVariMessage('AN_ACTION_DUE_DATE_IS_REQUIRED_FOR_ITEM').replace('%1%', itemString), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        resolve(false);
                    });
                } else {
                    resolve(true);
                }
            } else {
                resolve(true);
            }
        });
    }

    validateAssignTo(value: string, data: any, rowIndex: number, cellElement: HTMLElement) {
        let fmeType = this.domain.getFmeType();
        if (fmeType && fmeType.reqTaskActionDueDate == 'T' && isNullOrEmpty(data.dateActionDue) && !isNullOrEmpty(value)) {
            this.showMessageBox('INVALID_DATE_ACTION_DUE', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                setTimeout(() => {
                    let dataGrid = this.fmeTaskPlanGridComponent.getGridInstance();
                    dataGrid.focus(cellElement);
                    dataGrid.editCell(rowIndex, "dateActionDue");
                }, 100);
            });
            return false;
        } else {
            return true;
        }
    }

    clearEscalation(taskPlan: FmeTaskPlanDTO) {
        taskPlan.nextEscDate = null;
        taskPlan.lastEscLoginid = null;
        taskPlan.escsn = null;
        this.isModified = true;
    }

    onAssignToValueChanged(e: ValueChangedEvent, options: ColumnEditCellTemplateData) {
        let cellElement: HTMLElement = GridComponent.getCellElement(options);
        if (this.validateAssignTo(e.value, options.data, options.rowIndex, cellElement)) {
            if (options.data.assignTo && (e.value != options.data.assignTo))  {
                this.clearEscalation(options.data);
            }
            options.setValue(e.value);
            this.isModified = true;
            this.lockFmeRecord(this.fmeRecord.fmesn);
        }

    }

    taskPlanDrilldownAssignedTo(drilldownValue: string): void {
        this.viewInfoDrilldown(drilldownValue, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    onKeyPressValueChanged(options, event): void {
        this.lockFmeRecord(this.fmeRecord.fmesn);
        options.setValue(event.value);
        this.isModified = true;
    }

    deleteDisable(): boolean {
        return TaskPlanUtil.isDeleteDisabledForSingle(this.fmeTaskPlanGridComponent, this.isScreenViewOnly || this.fmeRecord?.fmeStatus != 'WP', (row) => this.isTaskCompleted(row));
    }

    isTaskEditable(row: FmeTaskPlanDTO): boolean {
        return TaskPlanUtil.isTaskEditable(row, !this.isScreenReadOnly(), (row) => this.isTaskCompleted(row));
    }

    isAssignToEditable(row: FmeTaskPlanDTO): boolean {
        let existingCondition: boolean = !this.isScreenReadOnly() && Boolean(row.dateActionDue || (this.domain.getFmeType() && this.domain.getFmeType().reqTaskActionDueDate != 'T'))
        return TaskPlanUtil.isTaskEditable(row, existingCondition, (row) => this.isTaskCompleted(row));
    }

    isTaskCompleted(row: FmeTaskPlanDTO): boolean {
        return row?.taskComplete === 'T';
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.isModified) {
                    this.showWarningMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING");
                    return false;
                }
                if (this.fmeRecord && this.fmeRecord.fmesn > 0) {
                    this.unlockFme(this.fmeRecord.fmesn);
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    sendFmeTaskPlanAssigneeEmail(): void {
        const changedTaskPlans = this.fmeTaskPlanGridData.filter(item1 => {
            const sameTaskCodes = this.fmeTaskPlanListBeforeSendingEmail.find(item2 => item1.fmeTaskPlanPk === item2.fmeTaskPlanPk);
            return !isNullOrEmpty(item1.assignTo) && (!sameTaskCodes || (sameTaskCodes && item1.assignTo !== sameTaskCodes.assignTo));
        });

        this.fmeTaskPlanListBeforeSendingEmail = lodash.cloneDeep(this.fmeTaskPlanGridData);

        if(!isNullOrEmpty(changedTaskPlans)) {
            // Send complete task plan objects so the email template has all the data
            this.assignToChangedTaskPlanList.fmeTaskPlans = changedTaskPlans;

            this.fmeTaskPlanService.sendTaskPlanAssignEmails(this.assignToChangedTaskPlanList).subscribe((data) => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                console.log('✅ Email API call completed');
            }, (error) => {
                console.error('❌ Email API call failed:', error);
            });
        }
    }
}
