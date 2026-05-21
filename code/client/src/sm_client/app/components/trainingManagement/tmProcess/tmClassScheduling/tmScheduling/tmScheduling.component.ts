'use strict';
import * as lodash from 'lodash';
import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TmClassSchedulingCommonController } from '../tmClassSchedulingCommon.controller';
import { TmClassSchedulingDomain } from '../tmClassScheduling.domain';
import { TmClassSchedulingService } from '../tmClassScheduling.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TmSchedulingService } from './tmScheduling.service';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { TmSchedulingDTO } from 'src/sm_client/app/common/dataservice/dto/tmSchedulingDTO.model';
import { PersonnelIdFindFormComponent, PersonnelIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/personnelIdFindForm/personnelIdFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { isNullOrEmpty, isNullOrUndefined, isObjectNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { ExpiredSkillSearchFormComponent } from 'src/sm_client/app/components/common/findFormAngular/expiredSkillSearchForm/expiredSkillSearchForm.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { ExpiredSkillPersonnelIdInfoRespObj } from 'src/sm_client/app/common/dataservice/domain/expiredSkillPersonnelIdInfoRespObj.model';
import { TmClassScheduleDTO } from 'src/sm_client/app/common/dataservice/dto/tmClassScheduleDTO.model';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import dxDataGrid, { CellClickEvent, ColumnEditCellTemplateData } from 'devextreme/ui/data_grid';
import { PersonnelIdFindFormRequestDTO } from 'src/sm_client/app/common/dataservice/dto/personnelIdFindFormRequestDTO.model';
import { PersonnelIdResponseDTO } from 'src/sm_client/app/common/dataservice/dto/personnelIdResponseDTO.model';
import { SaveClassSchedulingRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveClassSchedulingRequestDTO.model';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';

@Component({
    selector: 'tm-scheduling',
    templateUrl: './tmScheduling.html',
    standalone: true,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        PersonnelIdFindFormComponent,
        ExpiredSkillSearchFormComponent
    ],    
})
export class TmSchedulingComponent extends TmClassSchedulingCommonController implements OnInit, OnDestroy, AfterViewInit {
    tmClassSchedulingListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    tmClassSchedulingListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    tmClassSchedulingListGridHelper: GridHelper;
    tmClassSchedulingListGridConfig: TipGridConfig<TmSchedulingDTO>;
    tmClassSchedulingListDataSource: TipGridDataSource<TmSchedulingDTO>;
    tmClassSchedulingListData: TmSchedulingDTO[];
    originalClassSchedulingListData: TmSchedulingDTO[];
    newlyCreatedTmClassSchedulingListData: TmSchedulingDTO[];
    gridDataKey: TmSchedulingDTO;
    selectedRelationKey: TmSchedulingDTO;
    gridcanedit: boolean;
    newRelation: boolean;
    numScheduled: number;
    numRegisted: number;
    personnelIdFindForm = new LazyLoadedChildHelper<PersonnelIdFindFormComponent>();
    expiredSkillSearchForm = new LazyLoadedChildHelper<ExpiredSkillSearchFormComponent>();
    personnelIdAllowedInCurrentBu: boolean = true;
    
    @ViewChild(PersonnelIdFindFormComponent) set personnelIdFindFormInit(e: PersonnelIdFindFormComponent) {
        this.personnelIdFindForm.componentSetter(e);
    }
    @ViewChild(ExpiredSkillSearchFormComponent) set expiredSkillSearchFormInit(e: ExpiredSkillSearchFormComponent) {
        this.expiredSkillSearchForm.componentSetter(e);
    }
    @ViewChild(GridComponent) tmClassSchedulingListGrid: GridComponent;

    @ViewChild("tmSchedulingAttachment") tmSchedulingAttachment: TipAttachmentBarComponent;
    @ViewChild("tmSchedulingHtmlEditor") tmSchedulingHtmlEditorComponent: DxHtmlEditorComponent;
    tmSchedulingAttachmentSettings: TipAttachmentSettings;
    memoText: string;
    readOnly: boolean;
    
    constructor(public tmSchedulingService: TmSchedulingService, tmClassSchedulingService: TmClassSchedulingService, tmClassSchedulingDomain: TmClassSchedulingDomain, tipSharedService: TipSharedService, router: Router) {
        super('tmScheduling', tmClassSchedulingDomain, tmClassSchedulingService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        super.activate();
        this.tmClassSchedulingListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_CLASS_SCHEDULING_LIST_GRID_CONTAINER;
        this.tmClassSchedulingListGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_CLASS_SCHEDULING_LIST_GENERIC_NAME;
        this.tmClassSchedulingListData = [];
        this.newlyCreatedTmClassSchedulingListData = [];
        this.newRelation = false;
        this.selectedRelationKey = {};
        this.memoText = "";

        this.getAttachmentSettings();
        this.setMemoAndAttachment();

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.loadClassSchedulingList();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.SAVE_CHANGES, () => {
            this.saveData();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            this.cancelData();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.tmClassSchedulingListGridHelper = new GridHelper(this.angularDataService, this.tmClassSchedulingListGridContainer, this.tmClassSchedulingListGenericName, this.tmClassSchedulingListGrid.getGridInstance());
        this.loadData();
        this.setEditorConfig();
    }
    
    loadData(): void {
        this.gridcanedit = !this.isScreenReadOnly();
        this.loadClassSchedulingList();
        this.tmClassSchedulingListGridConfig = this.tmClassSchedulingSetGridConfig();
    }

    loadClassSchedulingList(): void {
        if (this.domain.currentSelectedRecord) {
            this.tmClassSchedulingListData = lodash.cloneDeep(this.domain.currentSelectedRecord.tmSchedulingDTO);
        }
        this.originalClassSchedulingListData = lodash.cloneDeep(this.tmClassSchedulingListData);
        if (!this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.RStatus == "I" || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit ||  this.domain.viewOnly) {
            this.domain.saveDataDisable = true;
        }
        this.updateHeaderData();
    }

    isReadOnlyScheduledConfirmedAttandenceColumn(): boolean {
        return this.domain.tmPwadmin && this.domain.tmPwadmin.editScaFields == 'F';
    }

    tmClassSchedulingSetGridConfig(): TipGridConfig<TmSchedulingDTO> {
        let gridConfig: TipGridConfig<TmSchedulingDTO> = GridComponent.getGridDefaultConfig(this.tmClassSchedulingListGridContainer);
        gridConfig.columns = this.tmSchedulingService.getLocationCodeBinLocationGridColumns(this.lang(), this.isReadOnlyScheduledConfirmedAttandenceColumn(), this);
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.gridcanedit
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 16
        };
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar":   "always",
            "useNative":       false,
            "scrollByContent": true,
            "scrollByThumb":   true
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            // TODO: Fix hlog usage - $log.info('onContentReady');
            let selectedRows: TmSchedulingDTO[] = e.component.getSelectedRowsData();

            if (selectedRows && selectedRows.length > 0) {
                e.component.selectRows([selectedRows[0]], false);
            } else {
                e.component.selectRowsByIndexes([0]);
            }
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            let index: number = this.tmClassSchedulingListData.indexOf(e.data);
            if (this.domain.recordEdited == true && index != this.tmClassSchedulingListData.indexOf(this.selectedRelationKey)) {
                e.cancel = true;
            }
        };

        gridConfig.onCellClick = (e) => {
            if (e.rowType == 'data') {
                if (!this.domain.recordEdited && e.data.tmClassSchedulePk != this.selectedRelationKey.tmClassSchedulePk) {
                } else if (e.data) {
                    this.selectedRelationKey = e.data;
                    e.component.selectRows(e.data, false);
                }
                if (this.gridcanedit == true) {
                    if (this.isPersonnelEditable()) {
                        e.component.columnOption("personnelId", "allowEditing", this.newRelation && !e.data.tmClassSchedulePk);
                    }
                    e.component.columnOption("scheduled", "allowEditing", true);
                    e.component.columnOption("confirmed", "allowEditing", true);
                    e.component.columnOption("attendance", "allowEditing", true);
                    e.component.columnOption("testResults", "allowEditing", true);
                    e.component.columnOption("dateClassTaken", "allowEditing", true);
                    e.component.columnOption("testScore", "allowEditing", true);
                    e.component.columnOption("dateTested", "allowEditing", true);
                    this.allowEditingScheduledConfirmedAttandenceColumn(e);
                } else {
                    e.component.columnOption("personnelId", "allowEditing", false);
                    e.component.columnOption("scheduled", "allowEditing", false);
                    e.component.columnOption("confirmed", "allowEditing", false);
                    e.component.columnOption("attendance", "allowEditing", false);
                    e.component.columnOption("testResults", "allowEditing", false);
                    e.component.columnOption("dateClassTaken", "allowEditing", false);
                    e.component.columnOption("testScore", "allowEditing", false);
                    e.component.columnOption("dateTested", "allowEditing", false);
                }
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditorPreparing', e);

            if (e.parentType == 'dataRow') {
                if (e.dataField == 'personnelId') {
                    $(e.editorElement).addClass("uppercase");
                } else if (e.dataField == 'testScore') {
                    e.editorOptions.maxLength = 10;
                } else if (e.dataField == 'reasonForAbsence') {
                    e.editorOptions.maxLength = 30;
                }
            }
            
            e.editorOptions.disabled = e.parentType == "dataRow" && e.row.data.attendance != "A" && this.isCellEditorDisabled(e.dataField);
            if (e.parentType == 'dataRow') {
                e.editorOptions.onValueChanged = (args: any) => {
                    //, TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    if (e.dataField == "personnelId") {
                        e.row.data.personnelId = args.value;
                    } else if (e.dataField == 'scheduled') {
                        e.row.data.scheduled = args.value;
                    } else if (e.dataField == 'confirmed') {
                        e.row.data.confirmed = args.value;
                    } else if (e.dataField == "attendance") {
                        e.row.data.attendance = args.value;
                    } else if (e.dataField == 'dateClassTaken') {
                        e.row.data.dateClassTaken = args.value;
                    } else if (e.dataField == 'testScore') {
                        e.row.data.testScore = args.value;
                    } else if (e.dataField == "dateTested") {
                        e.row.data.dateTested = args.value;
                    } else if (e.dataField == 'testResults') {
                        e.row.data.testResults = args.value;
                    } else if (e.dataField == 'reasonForAbsence') {
                        e.row.data.reasonForAbsence = args.value;
                    }
                    if (this.domain.recordEdited == false) {
                        this.selectedRelationKey = e.row.data;
                        e.component.selectRows([this.selectedRelationKey], false);
                    }
                    this.domain.recordEdited = true;
                    this.domain.saveDataDisable = false;
                };
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (!this.domain.recordEdited) {
                let key: TmSchedulingDTO = e.selectedRowKeys.length > 0 ? e.selectedRowKeys[0] : {};
                this.selectedRelationKey = key;
                this.memoText = key.memoText;
                this.setMemoAndAttachment();
            } else {
                e.component.selectRows([this.selectedRelationKey], false);
            }
        };
        gridConfig.onRowRemoved = (e) => {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
            this.selectedRelationKey = {};
            this.deleteRelation(e.data);
        };
        gridConfig.stateStoring = this.tmClassSchedulingListGridHelper.initGridStateStoring(this.domain.gridSettings);
        gridConfig.toolbar = this.tmClassSchedulingListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    isCellEditorDisabled(dataField: string): boolean {
        if(dataField == 'scheduled' || dataField == 'confirmed' || dataField == 'attendance') {
            return this.domain.tmPwadmin.editScaFields != 'T';
        } else if(dataField == 'reasonForAbsence') {
            return this.domain.tmPwadmin.editReasonForAbsence != 'T';
        } else {
            return false;
        }
    }

    isPersonnelEditable(): boolean {
        return this.domain.tmPwadmin.personnelAccess != 1;
    }

    createNewRelation(record?: TmSchedulingDTO): void {
        let entry: TmSchedulingDTO = {
            "businessUnit":    this.userData.businessUnit,
            "dateAdded":       new Date(),
            "personnelId":     record ? record.personnelId : "",
            "lastname":        record ? record.lastname : "",
            "firstname":       record ? record.firstname : "",
            "trainingClassSn": this.domain.currentSelectedRecord.trainingClassSn,
            "scheduled":       "F",
            "confirmed":       "F",
            "attachmentGrp":   0,
            "classScheduleSn": 0,
            "reasonModified":  "I",
            "revision":        0,
            "memoText":        ""
        };
        this.tmClassSchedulingListData.push(entry);
        this.newlyCreatedTmClassSchedulingListData.push(entry);
        this.selectedRelationKey = entry;
        this.memoText = "";
        this.newRelation = true;
        this.domain.recordIsEdited();
        let dataGrid: dxDataGrid = this.tmClassSchedulingListGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.tmClassSchedulingListData.length - 1]); 
        this.setMemoAndAttachment();
        this.personnelIdAllowedInCurrentBu = true;
    }

    saveData(): void {
        if (this.domain.recordEdited && this.validateData(this.domain.currentSelectedRecord, this.tmClassSchedulingListData)) {
            let dataGrid: dxDataGrid = this.tmClassSchedulingListGrid.getGridInstance();
            dataGrid.byKey(this.selectedRelationKey).then(keyData => {
                let locList: TmSchedulingDTO[] = [];
                locList.push(keyData);
                if (!this.selectedRelationKey.dateAdded) {
                    this.selectedRelationKey.dateAdded = new Date();
                }
                this.domain.currentSelectedRecord.tmSchedulingDTO = lodash.cloneDeep(this.tmClassSchedulingListData);
                // Set memo text for the currently selected row
                let selectedRowIndex = this.tmClassSchedulingListData.findIndex(row => row === this.selectedRelationKey);
                if (selectedRowIndex >= 0) {
                    this.domain.currentSelectedRecord.tmSchedulingDTO[selectedRowIndex].memoText = this.memoText;
                }
                this.domain.currentSelectedRecord.numRegistered = this.tmClassSchedulingListData.length;
                this.domain.currentSelectedRecord.newRelationInserted = this.newRelation;
                let params: SaveClassSchedulingRequestDTO = {
                    "tmClassScheduleDTO": this.domain.currentSelectedRecord as TmClassScheduleDTO,
                    "businessUnit":       this.userData.businessUnit,
                    "isClassUpdated":     false
                };
                let repeatCount: number = 0;
                let personnelPresentWithReasonForAbsence: boolean = false;
                for (let i = 0; i < this.tmClassSchedulingListData.length; i++) {
                    if (this.tmClassSchedulingListData[i].personnelId == keyData.personnelId) {
                        repeatCount++;
                    }
                    if (this.tmClassSchedulingListData[i].attendance == 'P' && !isNullOrEmpty(this.tmClassSchedulingListData[i].reasonForAbsence)) {
                        personnelPresentWithReasonForAbsence = true;
                    }
                }
                if (repeatCount <= 1 && keyData.personnelId && keyData.personnelId != "" && this.personnelIdAllowedInCurrentBu) {
                    if (personnelPresentWithReasonForAbsence) {
                        this.showMessageBox('REASON_FOR_ABSENCE_ONLY_ALLOWED_IF_PERSONNEL_IS_ABSENT_FROM_THE_CLASS', MESSAGE_DIALOG_BOX.OK);
                        return;
                    }
                    this.convertDateBackToDbCompatible(params.tmClassScheduleDTO);

                    TipAttachmentBarComponent
                    .saveAttachmentBars([this.tmSchedulingAttachment])
                    .then(() => {
                        this.tmClassSchedulingService.saveUpdateClassScheduling(params).subscribe(data => {
                            if (data.message) {
                                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                                if (data.message != 'CANCELING_DUPLICATE_PERSONNEL_ID_EXIST' && data.message != 'PLEASE_ENTER_A_VALID_PERSONNEL_ID') {
                                    this.tmClassSchedulingListData = lodash.cloneDeep(this.originalClassSchedulingListData);
                                    this.domain.recordEdited = false;
                                    this.domain.saveDataDisable = true;
                                    this.newlyCreatedTmClassSchedulingListData = [];
                                } else if (data.message == 'CANCELING_DUPLICATE_PERSONNEL_ID_EXIST') {
                                    this.tmClassSchedulingListData = lodash.cloneDeep(data.tmClassScheduleDTO[0].tmSchedulingDTO);
                                    this.originalClassSchedulingListData = lodash.cloneDeep(this.tmClassSchedulingListData);
                                    this.domain.recordEdited = false;
                                    this.domain.saveDataDisable = true;
                                    this.newlyCreatedTmClassSchedulingListData = [];
                                    this.selectedRelationKey = {};
                                    this.newRelation = false;
                                    this.updateHeaderData();
                                    this.domain.currentGridResults[this.domain.currentRecordIndex] = lodash.cloneDeep(data.tmClassScheduleDTO[0]);
                                }
                            } else {
                                this.updateDmWhereUsedList();
                                this.tmClassSchedulingListData = lodash.cloneDeep(data.tmClassScheduleDTO[0].tmSchedulingDTO);
                                this.originalClassSchedulingListData = lodash.cloneDeep(this.tmClassSchedulingListData);
                                this.domain.recordEdited = false;
                                this.domain.saveDataDisable = true;
                                this.newlyCreatedTmClassSchedulingListData = [];
                                this.selectedRelationKey = {};
                                this.newRelation = false;
                                this.updateHeaderData();
                                this.domain.currentGridResults[this.domain.currentRecordIndex] = lodash.cloneDeep(data.tmClassScheduleDTO[0]);
                            }
                            this.domain.currentSelectedRecord.tmSchedulingDTO = lodash.cloneDeep(this.originalClassSchedulingListData);
                            this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                            this.setMemoAndAttachment();
                        });
                    });
                } else if (repeatCount > 1) {
                    this.showMessageBox('DUPLICATE_PERSONNEL_ID_EXIST', MESSAGE_DIALOG_BOX.OK);
                    this.domain.currentSelectedRecord.tmSchedulingDTO = lodash.cloneDeep(this.originalClassSchedulingListData);
                } else if (!keyData.personnelId || keyData.personnelId == "") {
                    this.showMessageBox('PERSONNEL_ID_CAN_NOT_BE_BLANK', MESSAGE_DIALOG_BOX.OK);
                    this.domain.currentSelectedRecord.tmSchedulingDTO = lodash.cloneDeep(this.originalClassSchedulingListData);
                } else if(!this.personnelIdAllowedInCurrentBu) {
                    this.showMessageBox('PERSONNEL_ID_NOT_ALLOWED_IN_CURRENT_BU_PLEASE_UPDATE_BU_ACCESS', MESSAGE_DIALOG_BOX.OK);
                    this.domain.currentSelectedRecord.tmSchedulingDTO = lodash.cloneDeep(this.originalClassSchedulingListData);
                }
            });
        }
    }

    triggerDeleteRelation(): void {
        let dataGrid: dxDataGrid = this.tmClassSchedulingListGrid.getGridInstance();
        let selectedRows: TmSchedulingDTO[] = dataGrid.getSelectedRowsData();
        if (selectedRows && this.domain.currentSelectedRecord) {
            //, TODO: Fix hlog usage - $log.info('clickDelete getSelectedRowKeys', dataGrid.getSelectedRowKeys());
            let rowKeys: TmSchedulingDTO[] = dataGrid.getSelectedRowKeys();
            rowKeys.forEach((row) => {
                //, TODO: Fix hlog usage - $log.info('clickDelete row', row);
                let rowIndex: number = dataGrid.getRowIndexByKey(row);
                dataGrid.deleteRow(rowIndex);
            });
        }
    }

    deleteRelation(record: TmSchedulingDTO): void {
        if (this.domain.recordEdited) {
            this.domain.currentSelectedRecord.tmSchedulingDTO = [ record ];
            let params: SaveClassSchedulingRequestDTO = {
                "isDeleting":         true,
                "tmClassScheduleDTO": this.domain.currentSelectedRecord as TmClassScheduleDTO,
                "businessUnit":       this.userData.businessUnit,
                "isClassUpdated":     false
            };
            this.convertDateBackToDbCompatible(params.tmClassScheduleDTO);
            this.tmClassSchedulingService.saveUpdateClassScheduling(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedRecord.tmSchedulingDTO = data.tmClassScheduleDTO[0].tmSchedulingDTO;
                    this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    this.tmClassSchedulingListData = data.tmClassScheduleDTO[0].tmSchedulingDTO;
                    this.originalClassSchedulingListData = lodash.cloneDeep(this.tmClassSchedulingListData);
                    this.domain.recordEdited = false;
                    this.domain.saveDataDisable = true;
                    this.selectedRelationKey = {};
                    this.memoText = "";
                    this.newRelation = false;
                    this.updateHeaderData();
                }
            });
        }
    }

    cancelData(): void {
        this.cancelRelationData();
    }

    cancelRelationData(): void {
        TipAttachmentBarComponent.cancelAttachmentBars([this.tmSchedulingAttachment])
            .then(() => {
                this.tmClassSchedulingListData = lodash.cloneDeep(this.originalClassSchedulingListData);
                this.domain.recordEdited = false;
                this.domain.saveDataDisable = true;
                this.newlyCreatedTmClassSchedulingListData = [];
                // Re-point selectedRelationKey to the restored row so fields that were
                // mutated in-place during the edit (notably attachmentGrp, which
                // tmSchedulingAttachmentSaveEvent writes back onto the row reference)
                // revert to their pre-edit values. For a cancelled new relation the row
                // is gone from the restored list, so fall back to an empty key.
                const previousKey = this.selectedRelationKey?.tmClassSchedulePk;
                this.selectedRelationKey = previousKey
                    ? this.tmClassSchedulingListData.find(r => r.tmClassSchedulePk === previousKey) ?? {}
                    : {};
                this.newRelation = false;
                // Rebuild the bar's settings reference against the restored row.
                // cancelAttachmentBars() (now) clears the core's in-memory attachments
                // signal and resets its loaded-core marker, so this call drives the next
                // server reload through the signal-effect chain — re-fetching the row's
                // genuinely persisted attachments (if any) and keeping it empty otherwise.
                this.setMemoAndAttachment();
                let dataGrid: dxDataGrid = this.tmClassSchedulingListGrid.getGridInstance();
                dataGrid.refresh();
            });
    }

    updateHeaderData(): void {
        this.numRegisted = 0;
        this.numScheduled = 0;

        if (this.tmClassSchedulingListData) {
            this.numRegisted = this.tmClassSchedulingListData.length;
            this.numScheduled = this.tmClassSchedulingListData.filter(row => row.scheduled == 'T').length;
        }
    }

    openPersonnelIdFindFormModal(rowData: TmSchedulingDTO): void {
        if (this.newRelation &&  !rowData.tmClassSchedulePk) {
            let dataGrid: dxDataGrid = this.tmClassSchedulingListGrid.getGridInstance();
            const data = dataGrid.option('dataSource') as any[];
            const row = data.find(item => item.tmClassSchedulePk === rowData.tmClassSchedulePk);
            this.gridDataKey = dataGrid.keyOf(row); 
            let params = { "moduleName" : "TM","allowOnlyDepartment": this.domain.tmPwadmin.personnelAccess === 1, "deptNumber": this.userData.deptResp };
            this.personnelIdFindForm.loadComponent().then(element => {
                element.showFindForm(null, null, params);
            });
        }
    }

    personnelIdFindFormGridClickOK(selectedRows: PersonnelIdFindFormEvent): void {
        if (selectedRows && selectedRows[0]) {
            this.gridDataKey.personnelId = selectedRows[0].personnelId;
            this.gridDataKey.firstname = selectedRows[0].firstname;
            this.gridDataKey.lastname = selectedRows[0].lastname;
            this.gridDataKey.loginid = selectedRows[0].loginId;
            this.gridDataKey.supervisor = selectedRows[0].supervisor;
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
            this.personnelIdAllowedInCurrentBu = (selectedRows[0].allowBuAccess === 'T' && selectedRows[0].businessUnit === this.userData.businessUnit);
        }
    }

    openExpiredSkillSearchFormModal(): void {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.skillLevel) {
            this.expiredSkillSearchForm.loadComponent().then(element => {
                element.openExpiredSkillSearchForm(this.domain.currentSelectedRecord.skillLevel, this.domain.currentSelectedRecord.skillDesc, this.domain.currentSelectedRecord.businessUnit, true);
            });
        } else {
            this.showMessageBox('SKILL_LEVEL_MUST_BE_ENTERTED_ON_CLASS_TAB', MESSAGE_DIALOG_BOX.OK);
        }
    }

    expiredSkillSearchFormGridClickOK(selectedListRows: ExpiredSkillPersonnelIdInfoRespObj[]): void {
        this.newlyCreatedTmClassSchedulingListData = [];
        if (selectedListRows) {
            for (let row of selectedListRows) {
                this.createNewRelation(row);
            }
        }
    }

    isScheduledConfirmedOrAttendanceColumn(columnName: string): boolean {
        return columnName == 'scheduled' || columnName == 'confirmed' || columnName == 'attendance';
    }

    allowEditingScheduledConfirmedAttandenceColumn(e: CellClickEvent): void {
        if (e.data && e.rowType === 'data' && this.isReadOnlyScheduledConfirmedAttandenceColumn()
            && (this.isScheduledConfirmedOrAttendanceColumn(e.column.dataField))) {
            e.component.columnOption(e.column.dataField, "allowEditing", false);
        }
    }

    onPersonnelIdChanged(e: ValueChangedEvent, options: ColumnEditCellTemplateData): void {
        let params: PersonnelIdFindFormRequestDTO = {
            "personnelId":  e.value,
            "businessUnit": this.userData.businessUnit,
            "ignoreFld":    ""
        };
        this.angularDataService.findPersonnelIdList(params).subscribe(data =>{
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                let personnelIdListGridData: PersonnelIdResponseDTO[] = data.personnelIdList ? data.personnelIdList.filter(element => element.personnelId) : [];
                if (personnelIdListGridData.length > 0) {
                    let personnelIdData: PersonnelIdResponseDTO = personnelIdListGridData[0];
                    options.data.personnelId = personnelIdData.personnelId;
                    options.data.firstname = personnelIdData.firstname;
                    options.data.lastname = personnelIdData.lastname;
                    options.data.supervisor = personnelIdData.supervisor;
                    options.data.loginId = personnelIdData.loginId;
                    this.personnelIdAllowedInCurrentBu = (personnelIdData.allowBuAccess === 'T' && personnelIdData.businessUnit === this.userData.businessUnit);
                }
                this.domain.recordEdited = true;
                this.domain.saveDataDisable = false;
            }
        });
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                //, TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    this.showMessageBox('SAVE_DATA_WARNING', MESSAGE_DIALOG_BOX.OK);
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

    tmSchedulingAttachmentSaveEvent(event) {
        this.selectedRelationKey.attachmentGrp = event;
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
        // Mirror the new attachmentGrp into the bound settings reference.
        // Without this, the parent settings still carries the pre-save attachmentGrp
        // (typically 0 for a new relation), while the core component has already
        // recorded the freshly created group in loadedAttachmentCoreSettings.
        // When the user later downloads the attachment, the wrapper's updateViewingDoc
        // emits a spread of the (stale) parent settings via [(settings)] two-way
        // binding; the core then sees attachmentGrp(0) != loaded(grp), reloads with
        // attachmentGrp=0, and wipes the in-memory attachments — making the just-added
        // attachment vanish from the Remove popover before save.
        this.tmSchedulingAttachmentSettings = {
            ...this.tmSchedulingAttachmentSettings,
            attachmentGrp: event,
        };
    }

    memoTextModified() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    setMemoAndAttachment() : void {
        // this.getMemo();
        // Spread into a new object so the signal input on the OnPush attachment-bar wrapper
        // detects the reference change and re-propagates isViewOnly to the core component.
        // Direct property mutation on the existing reference is silently ignored by Angular
        // signal inputs, which caused the attachment button to remain disabled after row
        // selection even when the user has edit access (regression introduced in 10.20 when
        // the attachment bar was migrated to Angular Signals).
        this.tmSchedulingAttachmentSettings = {
            ...this.tmSchedulingAttachmentSettings,
            isViewOnly:   this.isScreenReadOnly() || ( this.domain.isRecordEdited() && !this.newRelation ) || isObjectNullOrEmpty(this.selectedRelationKey),
            businessUnit: lodash.get(this.selectedRelationKey, 'businessUnit', this.userData.businessUnit),
            attachmentGrp: lodash.get(this.selectedRelationKey, 'attachmentGrp', 0),
        };
        this.memoText = lodash.get(this.selectedRelationKey, 'memoText', '');
    }

    getAttachmentSettings() {
        this.tmSchedulingAttachmentSettings = {
            isViewOnly:          this.isScreenReadOnly() || ( this.domain.isRecordEdited() && !this.newRelation ) || isObjectNullOrEmpty(this.selectedRelationKey),
            moduleType:          "TM",
            canInsertAttachment: true,
            maxAttachmentSize:   0,
            allowProprietary:    false,
            canShowProprietary:  true,
            businessUnit:        lodash.get(this.selectedRelationKey, 'businessUnit', this.userData.businessUnit),
            attachmentGrp:       lodash.get(this.selectedRelationKey, 'attachmentGrp', 0),
            viewingDoc:          false
        };
        this.setupAttachBars(this.tmSchedulingAttachmentSettings);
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
        setHtmlConfigToComponent(this.tmSchedulingHtmlEditorComponent, editorConfig);
    }

    updateDmWhereUsedList(): void {
        const currentSettings = this.tmSchedulingAttachment.settings();
        this.tmSchedulingAttachmentSettings = {
            ...currentSettings,
            prevAttachGrp: currentSettings.attachmentGrp,
            attachmentGrp: this.selectedRelationKey?.attachmentGrp,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null,
                null, "Class Schedule Comments", this.domain.currentSelectedRecord.trainingClassSn)
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.tmSchedulingAttachmentSettings],
            this.tmSchedulingAttachment.attachmentService,
            this.tmSchedulingAttachment.lang()
        );
    }

    isObjectNullOrEmpty(obj: any): boolean {
        return isObjectNullOrEmpty(obj);
    }
}
