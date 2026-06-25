import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import * as lodash from 'lodash';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { DmCategoryDomain } from '../dmCategory.domain';
import { DmCategoryFormViewService } from './dmCategoryFormView.service';
import { DmCategory } from 'src/sm_client/app/common/dataservice/domain/dmCategory.model';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { DMCatToApprovalsUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dMCatToApprovalsUpdateRequestDTO.model';
import { DMCategoryUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dMCategoryUpdateRequestDTO.model';
import { DmCatToAprovals } from 'src/sm_client/app/common/dataservice/domain/dmCatToAprovals.model';
import { DMCategoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmCategoryRequestDTO.model';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { DmCatToApprovalsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmCatToApprovalsRequestDTO.model';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@Component({
    selector: 'dm-category-form-view',
    templateUrl: './dmCategoryFormView.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceFormViewComponent,
    FormsModule,
    CommonModule,
    DxTextBoxModule,
    GridComponent,
    ReassigneeFindFormComponent,
    TipAttributeDirectivesModule
  ]
})
export class DmCategoryFormView extends BaseComponentController implements OnInit, OnDestroy {
    dmCategoryFormViewService: DmCategoryFormViewService;
    angularDataService: AngularDataService;
    domain: DmCategoryDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    dmCategoryApprovalGridConfig: TipGridConfig<DmCatToAprovals>;
    dmCategoryApprovalGridHelper: GridHelper;
    selectedRelation: DmCatToAprovals;
    selectedRelationCopy: DmCatToAprovals;
    currentDmCategoryApprovalGridData: DmCatToAprovals[];
    dmCategoryApprovalGridData: DmCatToAprovals[];
    relationNewRecord: boolean;
    selectedRelationIndex: number;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    dmCategoryApprovalGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    dmCategoryApprovalGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    @ViewChild(ReassigneeFindFormComponent) reassigneeFindFormComponent: ReassigneeFindFormComponent;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    record: DmCategory;
    readOnly: boolean;
    gridDataSource: TipGridDataSource<DmCatToAprovals>;

    constructor(dmCategoryFormViewService: DmCategoryFormViewService, angularDataService: AngularDataService,
        dmCategoryDomain: DmCategoryDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("dmCategoryFormView", angularDataService, navigationService, dmCategoryDomain, tipSharedService, router);

        this.dmCategoryFormViewService = dmCategoryFormViewService;
        this.domain = dmCategoryDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain.relationDataEdited = false;
        this.currentDmCategoryApprovalGridData = [];
        this.dmCategoryApprovalGridData = [];
        
        this.dmCategoryApprovalGridContainer = GRID_CONTAINERS_GENERIC_NAMES.DM_CATEGORY_APPROVAL_GRID_CONTAINER;
        this.dmCategoryApprovalGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.DM_CATEGORY_APPROVAL_GRID_GENERIC_NAME;        
        this.relationNewRecord = false;
        this.selectedRelation = null;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.fetchDmCategoryDataFromDb(this.domain.currentSelectedRecord)
                .then(() => {
                    this.setGridDataSource();
                    this.refreshDmCategoryGrid();
                });
        });
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CREATE_RECORD, () => {
            this.currentDmCategoryApprovalGridData = [];
            this.dmCategoryApprovalGridData = [];
            this.selectedRelation = null;
            this.selectedRelationIndex = -1;
        });
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            this.refreshDmCategoryGrid();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.dmCategoryApprovalGridHelper = new GridHelper(this.angularDataService, this.dmCategoryApprovalGridContainer, 
                this.dmCategoryApprovalGridGenericName, this.dataGrid.getGridInstance());
        this.setGridDataSource();
        this.loadGridConfigAndData();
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

    getOriginalGridData(): DmCatToAprovals[] {
        return this.dmCategoryApprovalGridData;
    }
    getCurrentGridResults(): DmCatToAprovals[] {
        return this.currentDmCategoryApprovalGridData;
    }
    getCurrentSelectedRecord(): DmCatToAprovals {
        return this.selectedRelation;
    }
    getCurrentRecordIndex(): number {
        return this.selectedRelationIndex;
    }
    setCurrentGridResults(gridData: DmCatToAprovals[]) {
        this.currentDmCategoryApprovalGridData = gridData;
    }
    setCurrentSelectedRecord(record: DmCatToAprovals) {
        this.selectedRelation = record;
    }
    setCurrentRecordIndex(index: number) {
        this.selectedRelationIndex = index;
    }

    loadGridConfigAndData () {
        this.dmCategoryApprovalGridConfig = this.getListGridConfigs();
        this.loadDmCategoryData();
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.dmCategoryApprovalGridContainer);
        gridConfig.columns = this.dmCategoryFormViewService.getListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig.onContentReady = (e) => {
            let keys = e.component.getSelectedRowKeys();
            let lastSelectedRow = this.selectedRelation;
            if (!this.currentDmCategoryApprovalGridData || this.currentDmCategoryApprovalGridData.length == 0) {
                this.selectedRelation = null;
                this.selectedRelationIndex = -1;
            } else if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                this.setRelationRecord(this.currentDmCategoryApprovalGridData[0]);
                e.component.selectRows([this.selectedRelation], false);
            } else if (lastSelectedRow) {
                this.setRelationRecord(lastSelectedRow);
                e.component.selectRows([this.selectedRelation], false);
            }
            this.gridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.setRelationRecord
            });
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (this.domain.relationDataEdited) {
                return;
            }
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!this.domain.relationDataEdited) {
                    this.setRelationRecord(e.data);
                }
                e.component.selectRows([this.selectedRelation], false);
            }
        };
        gridConfig.onCellClick = (e) => {
            if (!this.domain.relationDataEdited) {
                this.setRelationRecord(e.data);
                this.selectedRelationCopy = lodash.cloneDeep(e.data);
                e.component.selectRows([this.selectedRelation], false);
            }
        };
        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            if (this.domain.relationDataEdited && !lodash.isEqual(e.data, this.selectedRelation)) {
                e.cancel = true;
            } else {
                e.component.selectRows([this.selectedRelation], false);
            }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onEditorPreparing', e );
            if (e.parentType == 'dataRow') {
                if (!this.isRelationGridEditable()) {
                    e.editorOptions.disabled = true;
                } else {
                    e.editorOptions.onValueChanged = (args => {
                        if (lodash.isEqual(e.row.data, this.selectedRelation)) {
                            if (!this.domain.relationDataEdited) {
                                this.selectedRelationCopy = lodash.cloneDeep(e.row.data);
                            }
                            if (e.dataField == "asmntOrder") {
                                e.row.data.asmntOrder = args.value;
                            }
                            if (e.dataField == "approvals") {
                                e.row.data.approvals = args.value ? 'T' : 'F';
                            }
                            if (e.dataField == "notification") {
                                e.row.data.notification = args.value ? 'T' : 'F';
                            }
                            this.setRelationRecord(e.row.data);
                            e.component.selectRowsByIndexes([e.row.rowIndex]);
                            this.domain.relationDataEdited = true;
                        } else {
                            e.cancel = true;
                        }
                    });
                }
            }
        };
        return gridConfig;
    }

    addRelation() {
        this.domain.relationDataEdited = true;
        this.relationNewRecord = true;
        let params: DmCatToAprovals = {
            "dmCategory":        this.record.dmCategory,
            "businessUnit":      this.userData.businessUnit,
            "dmCatToAprovalsPk": 0,
            "approvalGroup":     null,
            "asmntOrder":        null,
            "approvals":         'T',
            "notification":      'T'
        };
        this.currentDmCategoryApprovalGridData.push(params);
        this.dmCategoryApprovalGridData.push(params);
        this.selectedRelation = params;
        this.selectedRelationIndex = this.currentDmCategoryApprovalGridData.length - 1;
        this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        this.dataGrid.getGridInstance().refresh();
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
        let params: DmCatToApprovalsRequestDTO = {
            ...this.selectedRelation,
        };
        this.dmCategoryFormViewService.deleteDMCatToApprovalRecord(params).subscribe(data => {
            if (data.message && data.messageType != 'INFO') {
                let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromRelationGrid();
            }
        });
    }

    removeFromRelationGrid() {
        if (this.currentDmCategoryApprovalGridData && this.currentDmCategoryApprovalGridData.length > 0) {
            let index = this.currentDmCategoryApprovalGridData.findIndex(item => item.dmCatToAprovalsPk == this.selectedRelation.dmCatToAprovalsPk);
            if (index != -1) {
                this.currentDmCategoryApprovalGridData.splice(index, 1);
                index = this.dmCategoryApprovalGridData.findIndex(item => item.dmCatToAprovalsPk == this.selectedRelation.dmCatToAprovalsPk);
                this.dmCategoryApprovalGridData.splice(index, 1);
                if (this.currentDmCategoryApprovalGridData.length > 0) {
                    this.setRelationRecord(this.currentDmCategoryApprovalGridData[0]);
                } else {
                    this.selectedRelation = {};
                }
            }
            this.domain.dmCatToAprovalsList = lodash.cloneDeep(this.dmCategoryApprovalGridData);
            this.dataGrid.getGridInstance().refresh();
        }
    }

    saveRelation() {
        let param: DmCatToAprovals = {
            ...this.selectedRelation
        };
        this.saveDmCategory(param);
    }

    isApprovalGroupAlreadyExists(approvalGroup: string) {
        let exists = false;
        for (let j = 0; j < this.dmCategoryApprovalGridData.length; j++) {
            if (j == this.selectedRelationIndex) {
                continue;
            }
            exists = this.dmCategoryApprovalGridData[j].approvalGroup == approvalGroup;
            if (exists) {
                break;
            }
        }
        return exists;
    }

    prepareSaveRequestParams(recordToSave: DmCatToAprovals) {
        let params: DMCatToApprovalsUpdateRequestDTO = {
            dmCatToAprovals: null,
            isNew: this.relationNewRecord,
        }
        let exists = false;
        if (recordToSave.approvalGroup) {
            exists = this.isApprovalGroupAlreadyExists(recordToSave.approvalGroup);
            if (!exists) {
                params.dmCatToAprovals = recordToSave;
            } else {
                let warningMessage = this.getVariMessage(this.lang().DUPLICATE_RECORD_EXIST);
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                if (this.relationNewRecord) {
                    this.setParamOnError();
                }
            }
        } else {
            exists = true;
            let warningMessage = this.getVariMessage(this.lang().PLEASE_ENTER_VALID_APPROVAL_GROUP);
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            this.setParamOnError();
        }
        return {
            exists: exists,
            params: params,
        }
    }

    saveDmCategory(recordToSave: DmCatToAprovals) {
        let requestParams = this.prepareSaveRequestParams(recordToSave);
        let params: DMCatToApprovalsUpdateRequestDTO = requestParams.params;
        let exists = requestParams.exists;
        if (!exists) {
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            params.queryLbu = this.domain.queryData.usingChildren;
            this.dmCategoryFormViewService.updateDMCatToApproval(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);                    
                    this.setParamOnError();
                } else {
                    this.domain.relationDataEdited = false;
                    this.relationNewRecord = false;
                    this.loadDmCategoryData(recordToSave.approvalGroup);
                }
            });
        }
    }

    fetchDmCategoryDataFromDb(approvalGroupData: DmCategory): Promise<boolean> {
        if (objectIsEmpty(approvalGroupData)) {
            this.domain.dmCatToAprovalsList = [];
            return Promise.resolve(false);
        } else {
            let params: DMCategoryRequestDTO = {
                "dmCategory":   approvalGroupData.dmCategory,
                "businessUnit": this.userData.businessUnit,
            };
            return firstValueFrom(this.dmCategoryFormViewService.getDMCatToApprovalList(params))
                .then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            return false;
                        });
                    } else {                        
                        this.domain.dmCatToAprovalsList = lodash.get(data, 'dmCatToAprovalsList', []);
                        this.currentDmCategoryApprovalGridData = lodash.cloneDeep(this.domain.dmCatToAprovalsList);
                        this.dmCategoryApprovalGridData = lodash.cloneDeep(this.domain.dmCatToAprovalsList);
                        return true;
                    }
                });
        }
    }

    rowCancelChanges() {
        this.selectedRelationIndex = this.dmCategoryApprovalGridData.findIndex(item => item.dmCatToAprovalsPk == this.selectedRelation.dmCatToAprovalsPk);
        if (this.relationNewRecord) {
            this.currentDmCategoryApprovalGridData.splice(this.currentDmCategoryApprovalGridData.length-1, 1);
            this.dmCategoryApprovalGridData.splice(this.selectedRelationIndex, 1);
            if (this.currentDmCategoryApprovalGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.setRelationRecord(this.currentDmCategoryApprovalGridData[this.selectedRelationIndex]);
                } else {
                    this.selectedRelationIndex = this.currentDmCategoryApprovalGridData.length-1;
                    this.setRelationRecord(this.currentDmCategoryApprovalGridData[this.selectedRelationIndex]);
                }
                this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
            }
        } else {
            this.selectedRelation = lodash.cloneDeep(this.selectedRelationCopy);
            this.dmCategoryApprovalGridData[this.selectedRelationIndex] = lodash.cloneDeep(this.selectedRelation);
            this.setRelationRecord(this.selectedRelation);
        }
        this.domain.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    setParamOnError() {
        this.domain.relationDataEdited = true;
        this.relationNewRecord = true;
    }

    disabledCreateRelation() {
        return this.domain.relationDataEdited || this.domain.isViewOnly() || !this.isRelationGridEditable();
    }

    disabledDeleteRelation() {
        return this.domain.relationDataEdited  || this.domain.isViewOnly()
            || !this.currentDmCategoryApprovalGridData || this.currentDmCategoryApprovalGridData.length == 0 
            || !this.selectedRelation 
            || !this.isRelationGridEditable();
    }

    disableSaveRelation() {
        return !this.domain.relationDataEdited || this.domain.isViewOnly() || !this.isRelationGridEditable();
    }

    prevRecord() {
        this.selectedRelationIndex--;
        this.setRelationRecord(this.currentDmCategoryApprovalGridData[this.selectedRelationIndex]);
        this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
    }

    nextRecord() {
        this.selectedRelationIndex++;
        this.setRelationRecord(this.currentDmCategoryApprovalGridData[this.selectedRelationIndex]);
        this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
    }

    firstRecord() {
        this.selectedRelationIndex = 0;
        this.setRelationRecord(this.currentDmCategoryApprovalGridData[this.selectedRelationIndex]);
        this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
    }

    lastRecord() {
        this.selectedRelationIndex = this.currentDmCategoryApprovalGridData.length - 1;
        this.setRelationRecord(this.currentDmCategoryApprovalGridData[this.selectedRelationIndex]);
        this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
    }

    allowPrev() {
        return !this.domain.isRecordEdited() && this.domain.getCurrentSelectedRecord() && !this.domain.relationDataEdited &&
            this.currentDmCategoryApprovalGridData && this.selectedRelationIndex > 0;
    }

    allowNext() {
        return !this.domain.relationDataEdited && !this.domain.isRecordEdited() && this.domain.getCurrentSelectedRecord() &&
            this.currentDmCategoryApprovalGridData && this.selectedRelationIndex < this.currentDmCategoryApprovalGridData.length - 1;
    }

    isDmCategoryEditable() {
        return this.isFormViewDetailsEditable() && this.domain.isNewRecord();
    }

    isFormViewDetailsEditable() {
        return !(this.readOnly || this.domain.relationDataEdited || (!this.domain.isNewRecord() && this.domain.getCurrentSelectedRecord() && this.domain.getCurrentSelectedRecord().businessUnit !== this.userData.businessUnit));
    }

    setRelationRecord(record: DmCatToAprovals) {
        if (record) {
            this.selectedRelation = record;
            this.selectedRelationIndex = this.currentDmCategoryApprovalGridData ? this.currentDmCategoryApprovalGridData.findIndex(item => item.dmCatToAprovalsPk == record.dmCatToAprovalsPk) : -1;
        }
    }

    onApprovalGroupValueChanged(e: ValueChangedEvent) {
		this.selectedRelation.approvalGroup = e.value;
        this.domain.relationDataEdited = true;
	}

    openApprovalGroupFindForm(index?: number) {
        let formViewGridkey = this.dataGrid.getGridInstance().getKeyByRowIndex(index);
        if (!lodash.isEqual(formViewGridkey, this.selectedRelation) || !this.isRelationGridEditable()) {
            return;
        }
        this.reassigneeFindFormComponent.showPersonApprovalFindForm(false);
    }

    reassignPersonGroup(data: string) {
        if (data) {
            this.selectedRelation.approvalGroup = data;
            this.domain.relationDataEdited = true;
            this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        }
    }

    loadDmCategoryData(savedApprovalGroup?: string) {
        this.fetchDmCategoryDataFromDb(this.domain.currentSelectedRecord).then(success => {
            if (success) {
                if (savedApprovalGroup) {
                    let savedRecord = this.currentDmCategoryApprovalGridData.find(r => r.approvalGroup === savedApprovalGroup);
                    if (savedRecord) {
                        this.setRelationRecord(savedRecord);
                    }
                }
                this.dataGrid.getGridInstance().cancelEditData();
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }

    refreshDmCategoryGrid() {
        this.dmCategoryApprovalGridData = lodash.cloneDeep(this.domain.dmCatToAprovalsList);
        this.currentDmCategoryApprovalGridData = lodash.cloneDeep(this.dmCategoryApprovalGridData);
        if (this.currentDmCategoryApprovalGridData && this.currentDmCategoryApprovalGridData.length > 0) {
            this.setRelationRecord(this.currentDmCategoryApprovalGridData[0]);
            this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        }
        this.domain.relationDataEdited = false;
    }

    validationCheck() {
        if (!this.record.dmCategory || !this.record.dmCategory.trim()) {
            this.messageDialogBoxService.show(this.lang().PLEASE_ENTER_A_DM_CATEGORY_CODE_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus('dmCategory');
            });
            return true;
        }
        return false;
    }

    saveData() {
        if (!this.validationCheck()) {
            let params: DMCategoryUpdateRequestDTO = {
                "dmCategory":       this.record,
                "rStatus":          this.record.rstatus,
                "businessUnit":     this.userData.businessUnit,
                "isNew":            this.domain.newRecord,
            };
            this.dmCategoryFormViewService.saveDmCategoryData(params)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('saveUpdateDmCategory: ', data);
                    if (data.message) {
                        let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                        warningMessage = warningMessage.replace("%1%", this.lang().DM_CATEGORY);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.codeMaintenanceFormViewComponent.updateRecordInGrid(data.dmCategory, this.filterBy.bind(this));
                        this.codeMaintenanceFormViewComponent.changeRecordTo(data.dmCategory);
                        this.domain.clearFlags();
                    }
                });
        }
    }
    
    filterBy(record: DmCategory, item: DmCategory) {
        return item.dmCategory == record.dmCategory;
    }
    
    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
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

    recordChanged(record: DmCategory) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord()) ||
            (!objectIsEmpty(record) && (record.businessUnit != this.userData.businessUnit|| record.rstatus == 'I'));
    }

    isRelationGridEditable() {
        return !this.readOnly && !this.domain.isRecordEdited() && !this.domain.isNewRecord()
            && (this.domain.getCurrentSelectedRecord() && this.domain.getCurrentSelectedRecord().businessUnit === this.userData.businessUnit);
    }
}
