import { Component, Inject, OnDestroy, OnInit, viewChild, ChangeDetectionStrategy, signal, computed, Signal, effect } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AllocationStatusFormViewService } from './allocationStatusFormView.service';
import { AllocationStatusDomain } from '../allocationStatus.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import * as lodash from 'lodash';
import { AllocationStatusReasonCodeListDTO } from 'src/sm_client/app/common/dataservice/dto/allocationStatusReasonCodeListDTO.model';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { TCMAllocationStatusReasonCode } from 'src/sm_client/app/common/dataservice/domain/tcmAllocationStatusReasonCode.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@Component({
    selector: 'allocation-status-form-view',
    templateUrl: './allocationStatusFormView.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceFormViewComponent,
    FormsModule,
    CommonModule,
    DxTextBoxModule,
    GridComponent,
    TipAttributeDirectivesModule
  ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AllocationStatusFormView extends BaseComponentController implements OnInit, OnDestroy {
    allocationStatusFormViewService: AllocationStatusFormViewService;
    angularDataService: AngularDataService;
    domain: AllocationStatusDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newAllocationStatusRecord: any;
    recordSignal = signal<any>({});
    readOnlySignal = signal<boolean>(false);
    reasonCodeGridContainer = GRID_CONTAINERS_GENERIC_NAMES.REASON_CODE_GRID_CONTAINER;
	reasonCodeGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.REASON_CODE_GRID_GENERIC_NAME;
    reasonCodeGridConfig = signal<TipGridConfig<any>>(null);
    reasonCodeGridHelper: GridHelper;
    reasonCodeGridData = signal<TCMAllocationStatusReasonCode[]>([]);
	reasonCodeGridDataOrig: TCMAllocationStatusReasonCode[];
	reasonCodeModified = signal<boolean>(false);
    refreshDataSource = signal<number>(0);
	selectedReasonCodeRecord: TCMAllocationStatusReasonCode;
    selectedDataIndex: number;

    codeMaintenanceFormViewComponent = viewChild(GenericCodeMaintenanceFormViewComponent);
    reasonCodeGrid = viewChild<GridComponent>('reasonCodeGrid');

    constructor(allocationStatusFormViewService: AllocationStatusFormViewService, angularDataService: AngularDataService,
        allocationStatusDomain: AllocationStatusDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("allocationStatusFormView", angularDataService, navigationService, allocationStatusDomain, tipSharedService, router);

        this.allocationStatusFormViewService = allocationStatusFormViewService;
        this.domain = allocationStatusDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;

        effect(() => {
            const reasonCodeGridComponent = this.reasonCodeGrid();
            if (reasonCodeGridComponent) {
                this.reasonCodeGridHelper = new GridHelper(
                    this.tipSharedService.angularDataService,
                    this.reasonCodeGridContainer,
                    this.reasonCodeGridGenericName,
                    reasonCodeGridComponent.getGridInstance()
                );
                this.reasonCodeGridConfig.set(this.getReasonCodeGridConfig());
                this.loadReasonCodeData();
            }
        }, { allowSignalWrites: true });
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.loadReasonCodeData();
        });
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            if (this.reasonCodeModified()) {
                this.cancelReasonCodeChanges();
            } else {
                this.loadReasonCodeData();
            }
        });
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CREATE_RECORD, () => {
            this.initializeReasonCodeData();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadReasonCodeData() {
        const reasonCodeList = (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.reasonCodeList) ?
        lodash.cloneDeep(this.domain.currentSelectedRecord.reasonCodeList) : [];
        this.reasonCodeGridData.set(reasonCodeList);
        this.reasonCodeGridDataOrig = lodash.cloneDeep(reasonCodeList);
    }

    validationCheck() {
        const record = this.recordSignal();
        if ( !record.allocStatus ) {
            let warningMessage = this.lang().ENTER_ALLOCATION_STATUS;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        } else if (!record.description) {
            let warningMessage = this.lang().PLEASE_ENTER_DESCRIPTION_BEFORE_CONTINUING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        } else if (record.transactionType == 'N' && record.suppressHostDeAllocation == true && this.reasonCodeGridData().length == 0) {
            let warningMessage = this.lang().AT_LEAST_ONE_REASON_CODE_REQUIRED;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    prepareRecordForUI(record) {
        record.preventMaterialUsage = (record.preventMaterialUsage == 'T') ? true : false;
        record.defaultForNewAlloc = (record.defaultForNewAllocation == 'T') ? true : false;
        record.suppressHostDeAllocation = (record.suppressHostDeAllocation == 'T') ? true : false;
        record.revisedAt = dateToFrmtDateDetailed(new Date(record.authoredAt));
        record.revisedBy = record.author;
    }

    saveRecord() {
        if (this.validationCheck()) {
            return;
        }
        if (this.reasonCodeModified()) {
            this.saveReasonCode().then(() => {
                this.saveData();
            });
        } else {
            this.saveData();
        }

    }

    saveData(reactiveWhenDuplicate?: boolean) {
        const record = this.recordSignal();
        let params = {
            ...record,
            "active":                this.domain.newRecord ? 'A' : this.domain.currentSelectedRecord.active,
            "reactiveWhenDuplicate": reactiveWhenDuplicate ? 'T' : 'F'
        };

        params.preventMaterialUsage = params.preventMaterialUsage ? 'T' : 'F';
        params.defaultForNewAlloc = params.defaultForNewAlloc ? 'T' : 'F';
        params.suppressHostDeAllocation = params.suppressHostDeAllocation ? 'T' : 'F';
        params.businessUnit = this.userData.businessUnit;

        this.allocationStatusFormViewService.saveOrUpdateAllocationStatus(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                if (data.message == 'REACTIVATE_CONFIRMATION_MESSAGE') {
                    warningMessage = warningMessage.replace('%1%', this.getVariMessage('ALLOCATION_STATUS'));
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.saveData(true);
                        }
                    });
                } else {
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else if (data.tcmAllocationStatusList) {
                let changedStatusRecordList = data.tcmAllocationStatusList;
                const formViewComp = this.codeMaintenanceFormViewComponent();
                changedStatusRecordList.forEach(changedRecord => {
                    this.prepareRecordForUI(changedRecord);
                    if (formViewComp) {
                        formViewComp.updateRecordInGrid(changedRecord, this.filterBy.bind(this));
                        formViewComp.changeRecordTo(changedRecord);
                    }
                    this.domain.clearFlags();
                });

            } else if (data.tcmAllocationStatus) {
                this.prepareRecordForUI(data.tcmAllocationStatus);
                const formViewComp = this.codeMaintenanceFormViewComponent();
                if (formViewComp) {
                    formViewComp.updateRecordInGrid(data.tcmAllocationStatus, this.filterBy.bind(this));
                    formViewComp.changeRecordTo(data.tcmAllocationStatus);
                }
                this.domain.clearFlags();
            }
        });
    }

    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    filterBy(record, item) {
         return item.allocStatus == record.allocStatus;
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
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

    recordChanged(record: any) {
        this.recordSignal.set(record);
        this.readOnlySignal.set(this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord()));
        this.updateGridEditing();
    }

    onRecordPropertyChange(property: string, value: any) {
        this.recordSignal.update(r => ({ ...r, [property]: value }));
        const formViewComp = this.codeMaintenanceFormViewComponent();
        if (formViewComp) {
            formViewComp.valueChanged();
            this.refreshDataSource.update(val => val + 1);
        }
    }

    canCreateReasonCode() {
        const record = this.recordSignal();
        return !(this.readOnlySignal() || record.active == 'I' ||
        (record.businessUnit && record.businessUnit != this.userData.businessUnit) ||
        record.transactionType == 'P' || this.reasonCodeModified())  && record.suppressHostDeAllocation == true;
    }

    createReasonCode() {
        if (this.canCreateReasonCode()) {
            const record = this.recordSignal();
            let reasonCodeRecord: TCMAllocationStatusReasonCode = {
                "allocationStatus":   record.allocStatus,
                "reasonCode":         "",
                "businessUnit":       this.userData.businessUnit
            };
            this.reasonCodeGridData.update(arr => [...arr, reasonCodeRecord]);
            this.reasonCodeModified.set(true);
            this.selectedReasonCodeRecord = reasonCodeRecord;
            const formViewComp = this.codeMaintenanceFormViewComponent();
            if (formViewComp) {
                formViewComp.valueChanged();
                this.refreshDataSource.update(val => val + 1);
            }
            const reasonCodeGridComponent = this.reasonCodeGrid();
            if (reasonCodeGridComponent) {
                let dataGrid = reasonCodeGridComponent.getGridInstance();
                dataGrid.refresh();
                setTimeout(() => {
                    dataGrid.selectRowsByIndexes([this.reasonCodeGridData().length - 1]);
                }, 0);
            }
        }
    }

    canDeleteReasonCode() {
        const record = this.recordSignal();
        return !(this.readOnlySignal() || record.active == 'I' ||
        (record.businessUnit && record.businessUnit != this.userData.businessUnit) ||
        record.transactionType == 'P' || this.reasonCodeModified()) && record.suppressHostDeAllocation == true;
    }

    setSelectedDataIndex(record: TCMAllocationStatusReasonCode) {
        if (!record) {
            return;
        }
        this.selectedDataIndex = this.reasonCodeGridData().findIndex(data => data.tcmAllocStatReasonCodePk == record.tcmAllocStatReasonCodePk);
    }

    triggerReasonCodeDeletion() {
        this.setSelectedDataIndex(this.selectedReasonCodeRecord ? this.selectedReasonCodeRecord : null);
        let warningMessage = this.getVariMessage('DELETE_RECORD_CONFIRM');
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteReasonCode(this.selectedReasonCodeRecord);
                }
            });
    }

    deleteReasonCode(record: TCMAllocationStatusReasonCode) {
        if (this.canDeleteReasonCode()) {
            let reasonCodeList = [];
            reasonCodeList.push(record);
            let params: AllocationStatusReasonCodeListDTO = {
                "isDeleting":                    true,
                "allocationStatusReasonCodeList": reasonCodeList
            } 
            this.allocationStatusFormViewService.saveOrUpdateReasonCode(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.reasonCodeGridData.set(data.allocationStatusReasonCodeList);
                    this.selectReasonCodeRecordAfterDelete();
                    this.reasonCodeModified.set(false);
                }
            });
        }
    }

    selectReasonCodeRecordAfterDelete() {
        if (this.selectedDataIndex == this.reasonCodeGridData().length) {
            this.selectedDataIndex--;
        }
        const reasonCodeGridComponent = this.reasonCodeGrid();
        if (reasonCodeGridComponent) {
            if (this.selectedDataIndex > -1) {
                setTimeout(()=>{
                    let dataGrid = reasonCodeGridComponent.getGridInstance();
                    dataGrid.selectRowsByIndexes([this.selectedDataIndex]);
                    dataGrid.refresh();
                }, 100);
                this.selectedReasonCodeRecord = this.reasonCodeGridData()[this.selectedDataIndex];
            } else {
                this.selectedReasonCodeRecord = {};
                setTimeout(()=>{
                    let dataGrid = reasonCodeGridComponent.getGridInstance();
                    dataGrid.refresh();
                }, 100);
            }
        }
    }

    canSaveReasonCode() {
        const record = this.recordSignal();
        return !(this.readOnlySignal() || record.active == 'I' ||
        (record.businessUnit && record.businessUnit != this.userData.businessUnit) ||
        record.transactionType == 'P') && this.reasonCodeModified();
    }

    saveReasonCode() {
        if (this.canSaveReasonCode()) {
            const record = this.recordSignal();
            if (record.allocStatus && this.selectedReasonCodeRecord.reasonCode && this.selectedReasonCodeRecord.reasonCode.trim().length > 0) {
                var exists = false;
                var existsCount = 0;
                for (var i = 0; i < this.reasonCodeGridData().length; i++) {
                    exists = false;
                    if (this.reasonCodeGridData()[i].reasonCode && (this.reasonCodeGridData()[i].reasonCode.toUpperCase() == this.selectedReasonCodeRecord.reasonCode.toUpperCase())) {
                        existsCount++;
                        if (existsCount > 1) {
                            exists = true;
                            break;
                        }
                    }
                }
                if (exists) {
                    this.tipSharedService.messageDialogBoxService.show(this.lang().DUPLICATE_REASON_CODE_EXISTS, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.cancelReasonCodeChanges();
                    return Promise.reject();
                } else {
                    if (!this.selectedReasonCodeRecord.allocationStatus) {
                        this.selectedReasonCodeRecord.allocationStatus = record.allocStatus;
                    }
                    let reasonCodeList = [];
                    reasonCodeList.push(this.selectedReasonCodeRecord);
                    let params: AllocationStatusReasonCodeListDTO = {
                        "allocationStatusReasonCodeList": reasonCodeList
                    }
                    this.allocationStatusFormViewService.saveOrUpdateReasonCode(params).subscribe(data => {
                        if (data.message) {
                            let warningMessage = this.getVariMessage(data.message);
                            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                            return Promise.reject();
                        } else {
                            this.reasonCodeGridData.set(data.allocationStatusReasonCodeList);
                            this.reasonCodeGridDataOrig = lodash.cloneDeep(this.reasonCodeGridData());
                            this.reasonCodeModified.set(false);
                            return Promise.resolve();
                        }
                    });
                }
            } else {
                if (record.allocStatus) {
                    this.tipSharedService.messageDialogBoxService.show(this.lang().ENTER_REASON_CODE, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.tipSharedService.messageDialogBoxService.show(this.lang().ENTER_ALLOCATION_STATUS, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                return Promise.reject();

            }
        }
    }

    canCancelReasonCode() {
        const record = this.recordSignal();
        return !(this.readOnlySignal() || record.active == 'I' ||
        (record.businessUnit && record.businessUnit != this.userData.businessUnit)) && this.reasonCodeModified();
    }

    cancelReasonCodeChanges() {
        if (this.canCancelReasonCode()) {
            this.reasonCodeGridData.set(lodash.cloneDeep(this.reasonCodeGridDataOrig));
            this.reasonCodeModified.set(false);
            this.selectedReasonCodeRecord = {};
            const reasonCodeGridComponent = this.reasonCodeGrid();
            if (reasonCodeGridComponent) {
                let dataGrid = reasonCodeGridComponent.getGridInstance();
                dataGrid.refresh();
            }
        }
    }

    getReasonCodeGridConfig(): TipGridConfig<any> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.reasonCodeGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.allocationStatusFormViewService.getReasonCodeGridColumns( this);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 275;
        gridConfig.groupPanel = {
            "visible": false
        };
        gridConfig.columnChooser = {
            "enabled": false,
        };
        gridConfig.export = {
            "enabled": false
        };

		gridConfig.editing = {
            "mode": 'cell',
			"allowUpdating": this.canEditReasonCodeGrid()
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady( e );
            const reasonCodeGridComponent = this.reasonCodeGrid();
            if (reasonCodeGridComponent) {
                let dataGrid = reasonCodeGridComponent.getGridInstance();
                let selectedRows: TCMAllocationStatusReasonCode[] = dataGrid.getSelectedRowsData();

                if (selectedRows && selectedRows.length > 0) {
                    dataGrid.selectRows([selectedRows[0]], false);
                } else {
                    e.component.selectRowsByIndexes([0]);
                }
            }
        };   
        
        gridConfig.onEditingStart = (e) => {
            let index = this.reasonCodeGridData().indexOf(e.data);
            if (this.reasonCodeModified() == true && index != this.reasonCodeGridData().indexOf(this.selectedReasonCodeRecord)) {
                e.cancel = true;
            }
        };

        gridConfig.onCellClick = (e) =>{
            // TODO: Fix hlog usage - $log.info('onCellClick ', e);
			if ( (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                e.component.columnOption("reasonCode", "allowEditing", false);
			} else {
                e.component.columnOption("reasonCode", "allowEditing", true);
			}
            e.component.selectRows(e.key, false);
        };

        gridConfig.onSelectionChanged = (e) => {
            if (!this.reasonCodeModified()) {
                let key = e.selectedRowKeys.length > 0 ? e.selectedRowKeys[0] : null;
                this.selectedReasonCodeRecord = key;
            } else {
                e.component.selectRowsByIndexes([this.reasonCodeGridData().indexOf(this.selectedReasonCodeRecord)]);
            }
        };

        gridConfig.stateStoring = this.reasonCodeGridHelper.initGridStateStoring();
        return gridConfig;
    }

    canEditReasonCodeGrid() {
        const record = this.recordSignal();
        return !(this.readOnlySignal() || record.active == 'I' ||
        (record.businessUnit && record.businessUnit != this.userData.businessUnit) ||
        record.transactionType == 'P') && record.suppressHostDeAllocation == true;
    }

    onReasonCodeValueChanged(data) {
        this.reasonCodeModified.set(true);
        this.selectedReasonCodeRecord.reasonCode = data.value;
    }

    transactionTypeChange() {
        const formViewComp = this.codeMaintenanceFormViewComponent();
        if (formViewComp) {
            formViewComp.valueChanged();
            this.refreshDataSource.update(val => val + 1);
        }
        const record = this.recordSignal();
        if (record.transactionType == 'P') {
            this.recordSignal.update(r => ({ ...r, suppressHostDeAllocation: false }));
            if (this.reasonCodeModified()) {
                this.cancelReasonCodeChanges();
            }
        }
    }

    suppressHostDeAllocationRecordClick() {
        const record = this.recordSignal();
        if (record.suppressHostDeAllocation) {
            const formViewComp = this.codeMaintenanceFormViewComponent();
            if (formViewComp) {
                formViewComp.valueChanged();
                this.refreshDataSource.update(val => val + 1);
            }
            this.updateGridEditing();
        } else {
            if (this.reasonCodeModified()) {
                this.cancelReasonCodeChanges();
            }
        }
    }

    updateGridEditing() {
        if (this.reasonCodeGridConfig() && this.reasonCodeGridConfig()?.editing) {
            this.reasonCodeGridConfig.update(cfg => ({
                ...cfg,
                editing: { ...cfg.editing, allowUpdating: this.canEditReasonCodeGrid() }
            }));
        }
    }

    initializeReasonCodeData() {
        this.reasonCodeGridData.set([]);
        this.reasonCodeModified.set(false);
        this.selectedReasonCodeRecord = {};
    }
}
