// LINT_TAG 11FA582F7611855F6E051EA4B37056FC4D2CE445E349285DBD9B2D63823FFBE0
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TmPersonnelMasterCommonController } from '../tmPersonnelMasterCommon.controller';
import { TmPersonnelMasterDomain } from '../tmPersonnelMaster.domain';
import { TmBusinessUnitService } from './tmBusinessUnit.svc';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { InfoDrilldownRequestDTO, InfoDrillDownType } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { JobCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/jobCodeFindForm/jobCodeFindForm.component';
import { LocationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { SupplierFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { PersonnelIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/personnelIdFindForm/personnelIdFindForm.component';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TmpersonnelJobDTO } from 'src/sm_client/app/common/dataservice/dto/tmpersonnelJobDTO.model';
import { WorkShiftListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workShiftListRequestDTO.model';
import { TmPersonnelJobListDTO } from 'src/sm_client/app/common/dataservice/dto/tmPersonnelJobListDTO.model';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { TmPersonnelMasterService } from '../tmPersonnelMaster.svc';
import { TmJobCode } from 'src/sm_client/app/common/dataservice/domain/tmJobCode.model';
import { GLocationCodes } from 'src/sm_client/app/common/dataservice/domain/gLocationCodes.model';
import { FindSupplierRecordDataDTO } from 'src/sm_client/app/common/dataservice/dto/findSupplierRecordDataDTO.model';
import { PersonnelIdResponseDTO } from 'src/sm_client/app/common/dataservice/dto/personnelIdResponseDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { CellClickEvent } from 'devextreme/ui/data_grid';

@Component({
    selector: 'tm-business-Unit',
    templateUrl: './tmBusinessUnit.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        LocationFindFormComponent,
        JobCodeFindFormComponent,
        SupplierFindFormComponent,
        PersonnelIdFindFormComponent,
        TipInfoDrilldownComponent
    ],    
})
export class TmBusinessUnitComponent extends TmPersonnelMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    locationFindFormComponent = new LazyLoadedChildHelper<LocationFindFormComponent>();
    supplierFindFormComponent = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    personnelIdFindFormComponent = new LazyLoadedChildHelper<PersonnelIdFindFormComponent>();
    jobCodeFindFormComponent = new LazyLoadedChildHelper<JobCodeFindFormComponent>();
    infoDrillDownComponent = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    @ViewChild(LocationFindFormComponent) set locationFindFormInit(e: LocationFindFormComponent) {
        this.locationFindFormComponent.componentSetter(e);
    }
    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
        this.supplierFindFormComponent.componentSetter(element);
    }
    @ViewChild(PersonnelIdFindFormComponent) set personnelIdFindFormInit(e: PersonnelIdFindFormComponent) {
        this.personnelIdFindFormComponent.componentSetter(e);
    }
    @ViewChild(JobCodeFindFormComponent) set jobCodeFindFormInit(e: JobCodeFindFormComponent) {
        this.jobCodeFindFormComponent.componentSetter(e);
    }
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownComponentInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDownComponent.componentSetter(element);
    }
    @ViewChild(GridComponent) dataGrid: GridComponent;
    tmBusinessUnitService: TmBusinessUnitService;
    tmBusinessUnitListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    tmBusinessUnitListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    tmBusinessUnitListGridListHelper: GridHelper;
    tmBusinessUnitListGridConfig: TipGridConfig<TmpersonnelJobDTO>;
    tmBusinessUnitListData: TmpersonnelJobDTO[];
    originalTmBusinessUnitListData: TmpersonnelJobDTO[];
    saveJobDataDisable: boolean;
    jobRecordEdited: boolean;
    workShifts: string[];
    gridcanedit: boolean;
    gridKey: TmpersonnelJobDTO;
    selectedRelationKey: TmpersonnelJobDTO;
    newRelation: boolean;
    selectedDataIndex: number;
    fromModule: string;
    
    constructor(tmPersonnelMasterDomain: TmPersonnelMasterDomain, tmPersonnelMasterService: TmPersonnelMasterService, tmBusinessUnitService: TmBusinessUnitService, tipSharedService: TipSharedService) {
        super('tmBusinessUnit', tmPersonnelMasterDomain, tmPersonnelMasterService, tipSharedService);
        this.domain = tmPersonnelMasterDomain;
        this.tmBusinessUnitService = tmBusinessUnitService;
        this.tmBusinessUnitListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_PERSONNEL_MASTER_BU_GRID_CONTAINER;
        this.tmBusinessUnitListGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_PERSONNEL_MASTER_BU_GRID_GENERIC_NAME;
        this.tmBusinessUnitListData = [];
        this.saveJobDataDisable = true;
        this.jobRecordEdited = false;
        this.fromModule = "TM";
        this.newRelation = false;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.domain.currentRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
            this.loadBusinessUnitData();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CREATE_RECORD, () => {
            this.domain.currentRecord = this.getNewRecord();
            if (this.domain.tmPwadmin.personnelAccess == 1 && !isNullOrEmpty(this.userData.deptResp)) {
                this.domain.currentRecord.deptNum = this.userData.deptResp;
            }
            this.tmBusinessUnitListData = [];
            this.domain.currentSelectedRecord = this.domain.currentRecord;
            this.domain.recordEdited = true;
            this.populateRevisionInfo();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            this.domain.currentRecord = this.domain.newRecord ? {} : lodash.cloneDeep(this.domain.currentSelectedRecord);
            this.tmBusinessUnitListData = this.domain.newRecord ? [] : lodash.cloneDeep(this.domain.currentRecord.tmpersonnelJobDTO);
            this.convertDate(this.domain.currentRecord);
            this.populateRevisionInfo();
            this.cancelData();
            this.domain.recordEdited = false;
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.SAVE_CHANGES, () => {
            this.domain.currentRecord = { ...this.domain.currentRecord, ...this.domain.revisionInfo};
            this.saveData(this.domain.currentRecord);
        });
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.domain.currentRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
            this.populateRevisionInfo();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.tmBusinessUnitListGridListHelper = new GridHelper(this.angularDataService, this.tmBusinessUnitListGridContainer, this.tmBusinessUnitListGenericName, this.dataGrid.getGridInstance());
        this.loadData();
    }

    populateRevisionInfo() {
        if (this.domain.currentRecord?.RStatus == "A" && this.domain.currentRecord.businessUnit != this.userData.businessUnit) {
            this.domain.revisionInfo = {};
        } else {
            this.domain.revisionInfo = {
                "businessUnit": this.domain.currentRecord.businessUnit,
                "dateModified": this.domain.currentRecord.dateModified,
                "whoModified": this.domain.currentRecord.whoModified,
                "revision": this.domain.currentRecord.revision
            };
        }
        
    }

    allowAccessToCurrentBU() {
        this.domain.recordIsEdited();

        if (this.domain.currentRecord.allowBuAccess == 'T') {
            if (this.domain.currentRecord.businessUnit != this.userData.businessUnit) {
                this.domain.newBuRecord = true;
                this.domain.saveDataDisable = false;
                this.domain.currentRecord = {
                    ...this.domain.currentRecord,
                    ...this.getNewRecord(),
                    ...this.getNewRecordRevisionInfo()
                }
                this.populateRevisionInfo();
                this.domain.currentRecord.tmPersonnelBumPk = 0; 
            } else {
                this.populateRevisionInfo();
            }
        } else {
            this.populateRevisionInfo();
        }
    }

    getNewRecordRevisionInfo() {
        return {
            "businessUnit": this.userData.businessUnit,
            "dateModified": "",
            "whoModified": "",
            // "revision": 0
        };
    }

    isBuScreenAuditDisabled() {
        return this.domain.currentRecord?.RStatus == "A" && this.domain.currentRecord.businessUnit != this.userData.businessUnit;
    }

    loadWorkShiftData() {
        let params: WorkShiftListRequestDTO = {};
        params.businessUnit = this.userData.businessUnit;
        params.rStatus = 'A';
        params.includeChild = false;
        this.tmBusinessUnitService.getWorkShiftsForCodeMaintenance(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.workShifts = data.workShiftList.map(item => item.workShift);
            }
        });
    }

    loadBusinessUnitData() {
        this.tmBusinessUnitListData = ((this.domain.currentRecord) ? this.domain.currentRecord.tmpersonnelJobDTO : (
            (this.domain.currentSelectedRecord) ?  lodash.cloneDeep(this.domain.currentSelectedRecord.tmpersonnelJobDTO) : []));
        this.originalTmBusinessUnitListData = lodash.cloneDeep(this.tmBusinessUnitListData);
        this.convertDate(this.domain.currentRecord);
        this.populateRevisionInfo();
    }

    loadData() {
        this.loadWorkShiftData();
        this.gridcanedit = this.domain.currentSelectedRecord && !this.domain.viewOnly && this.domain.currentSelectedRecord.RStatus == 'A' && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
        this.loadBusinessUnitData();
        this.tmBusinessUnitListGridConfig = this.tmClassSchedulingSetGridConfig();
    }

    tmClassSchedulingSetGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.tmBusinessUnitListGridContainer);
        gridConfig.columns = this.getTmBusinessUnitGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.gridcanedit
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.allowColumnReordering = true;
        gridConfig.height = 350;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = this.dataGrid.getGridInstance();
            let selectedRows: TmpersonnelJobDTO[] = dataGrid.getSelectedRowsData();

            if (selectedRows && selectedRows.length > 0) {
                dataGrid.selectRows([selectedRows[0]], false);
            } else {
                e.component.selectRowsByIndexes([0]);
            }
        };

        gridConfig.onEditingStart = (e) => {
            let index = this.tmBusinessUnitListData.indexOf(e.data);
            if (this.jobRecordEdited == true && index != this.tmBusinessUnitListData.indexOf(this.selectedRelationKey)) {
                e.cancel = true;
            }
        };

        gridConfig.onCellClick = (e: CellClickEvent<TmpersonnelJobDTO, TmpersonnelJobDTO>) => {
            if (this.jobRecordEdited == false) {
                e.component.selectRowsByIndexes([e.rowIndex]);
                if (e.data) {
                    e.component.columnOption("jobCode", "allowEditing", false);
                    e.component.columnOption("jobCode", "cssClass", "readOnly");
                }
            } else {
                if (e.data) {
                    e.component.columnOption("jobCode", "allowEditing", true);
                    e.component.columnOption("jobCode", "cssClass", "");
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            if (!this.jobRecordEdited) {
                let key = e.selectedRowKeys.length > 0 ? e.selectedRowKeys[0] : null;
                this.selectedRelationKey = key;
            } else {
                e.component.selectRowsByIndexes([this.tmBusinessUnitListData.indexOf(this.selectedRelationKey)]); 
                if(this.isJobCodeEmpty(e)) {
                    let dataGrid = this.dataGrid.getGridInstance();
                    dataGrid.focus(dataGrid.getCellElement(this.tmBusinessUnitListData.indexOf(this.selectedRelationKey), 'jobCode'));
                    dataGrid.editCell(this.tmBusinessUnitListData.indexOf(this.selectedRelationKey), 'jobCode');  
                }
            }
        };
        gridConfig.stateStoring = this.tmBusinessUnitListGridListHelper.initGridStateStoring(this.domain.gridSettings);
        gridConfig.toolbar = this.tmBusinessUnitListGridListHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    isJobCodeEmpty(e) {
        let currentSelectedRowKeys = lodash.get(e, "currentSelectedRowKeys", []);
        return lodash.size(currentSelectedRowKeys) > 0 && lodash.isEmpty(currentSelectedRowKeys[0].jobCode);
    }

    //Find Form Start
    openJobCodeFindForm(index: number) {
        let datagrid = this.dataGrid.getGridInstance();
        this.gridKey = datagrid.getKeyByRowIndex(index);
        if (this.gridKey && !this.gridKey.tmPersonnelBumJobPk) {
            this.jobCodeFindFormComponent
                .loadComponent()
                .then(element => {
                    element.showFindForm();
            });
        }
    }

    jobCodeFindFormGridClickOK(data: TmJobCode[]) {
        if (data && data[0]) {
            this.gridKey.jobCode = data[0].jobCode;
            this.gridKey.jobCodeDesc = data[0].jobCodeDesc;
            this.gridKey.origBusinessUnit = data[0].businessUnit;
            this.jobRecordEdited = true;
            this.saveJobDataDisable = false;
        }
    }
 
    getTmBusinessUnitGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "allowEditing":    false,
                "alignment":       'center',
                "dataField":       'jobCode',
                "dataType":        'string',
                "caption":         lang['JOB_CODE'],
                "cellTemplate":     "jobCodeViewTemplate",
                "editCellTemplate": "jobCodeEditTemplate",
                "validationRules" : this.isJobCodeRequired() ? [
                    {
                        "type":    "required",
                        "message": lang["ENTER_VALID_JOB_CODE"]
                    }
                ] : undefined,
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'jobCodeDesc',
                "dataType":     'string',
                "caption":      lang['DESCRIPTION']
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "dataType":     'string',
                "caption":      lang['ORIGINATING_BUSINESS_UNIT']
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'businessUnit',
                "dataType":     'string',
                "caption":      lang['BUSINESS_UNIT']
            }
    ];
        return columns;
    }

    isJobCodeRequired() {
        return this.domain.tmSetup && "VL".includes(this.domain.tmSetup.jobCodeValidate);
    }

    createNewRelation () {
        let entry: TmpersonnelJobDTO = {
            "jobCode":          this.domain.currentSelectedRecord.jobCode,
            "businessUnit":     this.userData.businessUnit,
            "origBusinessUnit": this.userData.businessUnit,
            "pisn":             this.domain.currentSelectedRecord.pisn
        };
        this.tmBusinessUnitListData.push(entry);
        this.selectedRelationKey = entry;
        this.newRelation = true;
        this.jobRecordIsEdited();
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.tmBusinessUnitListData.length - 1]);
        dataGrid.columnOption("jobCode", "allowEditing", true);
        dataGrid.columnOption("jobCode", "cssClass", ""); 
    }

    triggerDeleteRelation () {
        this.setSelectedDataIndex(this.selectedRelationKey ? this.selectedRelationKey : null);
        let warningMessage = this.getVariMessage('DELETE_RECORD_CONFIRM');
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    if (!this.newRelation) {
                        this.deleteRelation(this.selectedRelationKey);
                    }
                }
            });
    }

    saveJobData () {
        if (this.jobRecordEdited) {
            let dataGrid = this.dataGrid.getGridInstance();
            dataGrid.byKey(this.selectedRelationKey).then(keyData => {
                let jobList = [];
                jobList.push(keyData);
                let params: TmPersonnelJobListDTO = {
                    "tmpersonnelJobDTO": jobList,
                    "businessUnit":      this.userData.businessUnit,
                    "loginId":           this.domain.currentSelectedRecord.loginid,
                    "pisn":              this.domain.currentSelectedRecord.pisn
                };
                let repeatCount = 0;
                for (let i = 0; i < this.tmBusinessUnitListData.length; i++) {
                    if (this.tmBusinessUnitListData[i].jobCode == keyData.jobCode) {
                        repeatCount++;
                    }
                }
                if (repeatCount <= 1) {
                    if(lodash.isEmpty(keyData.jobCode)) {
                        this.warningMessage = this.getVariMessage('ENTER_VALID_VARIABLE').replace("%1%", "Job Code");
                        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK).then(() => {
                            let index = dataGrid.getRowIndexByKey(keyData);
                            dataGrid.focus(dataGrid.getCellElement(index, 'jobCode'));
                            dataGrid.editCell(index, 'jobCode');
                        })
                    } else {
                        this.savePersonnelToJobCodeRelation(params);
                    }
                } else {
                    this.warningMessage = this.getVariMessage('DUPLICATE_JOB_CODE_EXIST');
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                }
            });
        }
    }

    savePersonnelToJobCodeRelation(params: TmPersonnelJobListDTO) {
        this.tmBusinessUnitService.saveOrUpdatePersonnelJobCode(params).subscribe(data => {
            if (data.message) {
                let message = this.getVariMessage(data.message);
                if (data.jobCodeValidationType == "L") {
                    this.messageDialogBoxService.show(message.replace("%1%", "Job Code"), MESSAGE_DIALOG_BOX.YESNO)
                        .then(clickedButton => {
                            if (clickedButton == MESSAGE_DIALOG_BOX.YES) {
                                this.savePersonnelToJobCodeRelation({
                                    ...params,
                                    "acceptWarning": true
                                });
                            }
                        });
                } else if (data.jobCodeValidationType) {
                    this.messageDialogBoxService.show(message.replace("%1%", "Job Code"), MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.message == 'WARN_INSERT_PERSONNEL_TO_SKILL_RELATION') {
                        let message = this.getVariMessage(data.message);
                        this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.YESNO)
                            .then(clickedButton => {
                                if (clickedButton == MESSAGE_DIALOG_BOX.YES) {
                                    this.savePersonnelToJobCodeRelation({
                                        ...params,
                                        "acceptInsertSkillRelationWarning": true
                                    });
                                }
                            });
                    } else {
                        this.warningMessage = message;
                        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                    }
                }
            } else {
                this.tmBusinessUnitListData = data.tmpersonnelJobDTO;
                this.originalTmBusinessUnitListData = lodash.cloneDeep(this.tmBusinessUnitListData);
                this.domain.currentSelectedRecord.tmpersonnelJobDTO = lodash.cloneDeep(this.tmBusinessUnitListData);
                this.newRelation = false;
                this.saveData(this.domain.currentRecord);
                this.saveCancelJob();
            }
        });
    }

    cancelData() {
        this.cancelRelationData();
    }

    cancelRelationData () {
        this.tmBusinessUnitListData = lodash.cloneDeep(this.originalTmBusinessUnitListData);
        this.jobRecordEdited = false;
        this.saveJobDataDisable = true;
        this.selectedRelationKey = {};
        this.newRelation = false;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.refresh();
    }

    selectRecordAfterDelete() {
        if (this.selectedDataIndex == this.tmBusinessUnitListData.length) {
            this.selectedDataIndex--;
        }
        if (this.selectedDataIndex > -1) {
            setTimeout(()=>{
                let dataGrid = this.dataGrid.getGridInstance();
                dataGrid.selectRowsByIndexes([this.selectedDataIndex]);
                dataGrid.refresh();
            }, 100);
            this.selectedRelationKey = this.tmBusinessUnitListData[ this.selectedDataIndex ];
        } else {
            this.selectedRelationKey = {};
            setTimeout(()=>{
                let dataGrid = this.dataGrid.getGridInstance();
                dataGrid.refresh();
            }, 100);
        }
    }

    setSelectedDataIndex(record: TmpersonnelJobDTO) {
        if (!record) {
            return;
        }
        this.selectedDataIndex = this.tmBusinessUnitListData.findIndex(data => data.tmJobCodePk == record.tmJobCodePk);
    }

    deleteRelation (record: TmpersonnelJobDTO) {
        let locList = [];
        locList.push(record);
        let params: TmPersonnelJobListDTO = {
            "isDeleting":        true,
            "tmpersonnelJobDTO": locList,
            "businessUnit":      this.userData.businessUnit,
            "loginId":           this.domain.currentSelectedRecord.loginid,
            "pisn":              this.domain.currentSelectedRecord.pisn
        };
        this.deletePersonnelJobCode(params);
    }

    deletePersonnelJobCode (params: TmPersonnelJobListDTO) {
        this.tmBusinessUnitService.saveOrUpdatePersonnelJobCode(params).subscribe(data => {
            if (data.message == "WARN_DELETE_JOB_CODE") {
                let message = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.YESNO)
                    .then(clickedButton => {
                        if (clickedButton == MESSAGE_DIALOG_BOX.YES) {
                            this.deletePersonnelJobCode({
                                ...params,
                                "acceptDeleteWarning": true
                            });
                        }
                    });
            } else if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.tmBusinessUnitListData = data.tmpersonnelJobDTO;
                this.domain.currentRecord.tmpersonnelJobDTO = lodash.cloneDeep(this.tmBusinessUnitListData);
                this.domain.currentSelectedRecord.tmpersonnelJobDTO = lodash.cloneDeep(this.tmBusinessUnitListData);
                this.selectRecordAfterDelete();
                this.saveData(this.domain.currentRecord);
                this.newRelation = false;
                this.saveCancelJob();
            }
        });
    }

    openLocationCodeFindForm() {
        this.locationFindFormComponent
            .loadComponent()
            .then(element => {
                element.showFindForm();
            });
    }

    locationFindFormGridClickOK(data: GLocationCodes[]) {
        this.domain.currentRecord.locationCode = data[0].locateCode;
        this.domain.recordIsEdited();
    }

    openSupplierFindForm() {
        this.supplierFindFormComponent
            .loadComponent()
            .then(element => {
                element.showFindForm();
            });
    }

    supplierFindFormGridClickOK(selectedRows: FindSupplierRecordDataDTO[]) {
        if (selectedRows && selectedRows[0]) {
            this.domain.currentRecord.supplier = selectedRows[0].supplierNumber;
            this.domain.recordIsEdited();
        }
    }

    instructorTypeChanged() {
        this.domain.recordIsEdited();
        this.domain.currentRecord.instructorType != 'E' ? this.domain.currentRecord.supplier = '' : true;
    }

    instructorChanged() {
        this.domain.recordIsEdited();
        this.domain.currentRecord.instructor == 'F' ? this.domain.currentRecord.supplier = '' : true;
    }

    personalMasterFindForm() {
        this.personnelIdFindFormComponent
            .loadComponent()
            .then(element => {
                element.showFindForm();
            });
    }

    personnelIdFindFormGridClickOK(rows: PersonnelIdResponseDTO[]) {
        if (rows && rows[0] && rows[0].personnelId) {
            this.domain.currentRecord.supervisor = rows[0].personnelId;
            this.domain.recordIsEdited();
        }
    }

    showInfoDrilldownFrom(fieldData: string, caption: string, type: InfoDrillDownType) {
        setTimeout(() => {
            if (!isNullOrEmpty(fieldData) && type != null) {
                let params: InfoDrilldownRequestDTO = {
                    "drilldownValue":  "",
                    "drilldownValue2": fieldData,
                    "businessUnit":    this.userData.businessUnit,
                    "drilldownType":   type
                };
                this.infoDrillDownComponent
                    .loadComponent()
                    .then(element => {
                        element.showInfoDrilldown(caption, params);
                    });
            }
        }, 0);
    }

    jobRecordIsEdited() {
        this.jobRecordEdited = true;
        this.saveJobDataDisable = false;
    }

    saveCancelJob() {
        this.jobRecordEdited = false;
        this.saveJobDataDisable = true;
    }

    onjobCodeChanged(e: ValueChangedEvent) {
        this.selectedRelationKey.jobCode = e.value;
        this.jobRecordIsEdited();
    }

    isJobCodeEditable(index: number) {
        return this.newRelation && ((this.tmBusinessUnitListData.length - 1) == index);
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && !this.domain.isTransitionInEditModeAllowed(transitionInfo.goingToState)) {
                    let warningMessage = this.getVariMessage('SAVE_DATA_WARNING');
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
}
