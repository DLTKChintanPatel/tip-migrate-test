// LINT_TAG 975707EA2C6040E2D98582E50DE953C1F959ACCB3941030F53C22FFA7C151774
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GRID_CONTAINERS_GENERIC_NAMES, LOCAL_STORAGE_KEYS } from 'src/sm_client/app/components/common/enums-angular';
import { hideModal, showModal } from '../../../../utils/htmlComponentUtils';
import BaseComponentController from '../../../baseComponent.controller';
import { SpecificInstructionListService } from './specificInstructionList.service';
import { SpecificInstructionDomain } from '../specificInstruction.domain';
import { MdManufacturingPlanDomain } from '../../../masterData/mdManufacturingPlan/mdManufacturingPlan.domain';
import { SpecificInstructionComponent } from '../specificInstruction.component';
import DevExpress from 'devextreme';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GridComponent, gridDoubleClick } from '../../../tipBasicComponents/grid/grid.component';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { isNullOrEmpty, isObjectNullOrEmpty } from '../../../../utils/objectUtils';
import { map } from 'rxjs/operators';
import DataSource from 'devextreme/data/data_source';
import { SpecificInstructionCommonController } from '../specificInstructionCommon.controller';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
@Component({
	selector: 'specific-instruction-list',
    templateUrl: './specificInstructionList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ]
})
export class SpecificInstructionListComponent extends SpecificInstructionCommonController implements OnInit, OnDestroy {
    specificInstructionListService: SpecificInstructionListService;
    angularDataService: AngularDataService;
    domain: SpecificInstructionDomain;
    tipSharedService: TipSharedService;
    navigationService: NavigationService;
    specificInstructionListGridContainer: string;
    specificInstructionListGenericName: string;
    specificInstructionRecord: any;
    specificInstructionGridData: any[];
    mapSource: DataSource;
    specificInstrucionListGridConfig: TipGridConfig<any>;
    mdManufacturingPlanDomain: MdManufacturingPlanDomain;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild('specificInstructionListGridComponent') specificInstructionListGridComponent: GridComponent;
    isAllInstructionMismatchedWithOperationStep: any;
    specificInstructionListGridCanEdit: boolean;
    specificInstructionGridHelper: any;

    constructor(specificInstructionListService: SpecificInstructionListService, angularDataService: AngularDataService, specificInstructionDomain: SpecificInstructionDomain, mdManufacturingPlanDomain: MdManufacturingPlanDomain, tipSharedService: TipSharedService, navigationService: NavigationService, public notificationService: NotificationService, router: Router) {
        super("specificinstructionlist", angularDataService, specificInstructionDomain, navigationService,  tipSharedService, mdManufacturingPlanDomain, specificInstructionListService, notificationService, router);
        super.activate();
        this.specificInstructionListService = specificInstructionListService;
        this.angularDataService = angularDataService;
        this.domain = specificInstructionDomain;
        this.tipSharedService = tipSharedService;
        this.angularDataService = angularDataService;
        this.navigationService = navigationService;
        this.mdManufacturingPlanDomain = mdManufacturingPlanDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain.saveDataDisable = true;
        this.domain.deleteDisable = !this.canEditSpecInst();
        this.domain.isCopyHeaderDisable = true;
        this.domain.reactivateDisable = true;
        this.domain.auditTrailDisable = true;
        this.specificInstructionListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SPECIFIC_INSTRUCTION_LIST_GRID_CONTAINER;
        this.specificInstructionListGridCanEdit = false;
        this.specificInstructionListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SPECIFIC_INSTRUCTION_LIST_GENERIC_NAME;
        this.domain.isCreatingNewSpecificInstruction = false;
        //let self1 = this;
        this.specificInstructionRecord = this.domain.currentSelectedSpecificInstructionRecord ? this.domain.currentSelectedSpecificInstructionRecord : {};
    }

    ngOnInit(): void {
        super.onInit();
        if (!this.isFromMfgPlan) {
            this.domain.createNewDisable = !this.canCreateSpecificInstruction();
        }
        this.getSnSetUp();
        if (this.isInMfgPlanSpecificInstruction()) {
            if (!this.tipSharedService.stateInfoService.stateInfo.previousState.includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanspecificinstructions")) {
                this.domain.clearDomain();
            }
            this.domain.operationStepsLoaded = false;
            this.getOperationStepsOfRoutingUnderMFGPlan();
            this.domain.createNewDisable =  !this.canCreateSpecificInstruction();
            this.domain.deleteDisable = !this.canEditSpecInst();
        } else if (!this.tipSharedService.stateInfoService.stateInfo.previousState.includes("/app/codemaintenance/specificinstruction")) {
            this.domain.clearDomain();
        }

        this.subscribeToEventQueueService(this.domain, 'SPECIFIC_INSTRUCTION_RECORD_CHANGED', () => {
            this.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, 'CREATE_SPECIFIC_INSTRUCTION', () => {
            this.domain.createNewRecord = true;
            this.navigate([this.urlNavigateToDetails], {});
        });

        this.subscribeToEventQueueService(this.domain, 'SPECIFIC_INSTRUCTION_RECORD_UPDATED', () => {
                this.loadData();
        });

        this.subscribeToEventQueueService(this.domain, 'MANUFACTURING_PLAN_RECORD_CHANGED', () => {
            this.performPostNavigationOperationOnMfgPlan();
        });

        this.subscribeToEventQueueService(this.mdManufacturingPlanDomain, 'MANUFACTURING_PLAN_RECORD_CHANGED', () => {
            this.performPostNavigationOperationOnMfgPlan();
            this.domain.dispatchEvent('SUBSCRIBE_PLAN_UPDATE');
        });

        this.subscribeToEventQueueService(this.domain, 'CURRENT_OPERATION_SWITCH_TOGGLED', () => {
            this.domain.goToFormViewWithSingleInst = true;
            this.filterSpecInstGrid();
        });

        this.subscribeToEventQueueService(this.domain, 'OPERATION_STEP_SELECTION_CHANGED', () => {
            this.domain.goToFormViewWithSingleInst = true;
            this.domain.specificInstructionListRefresh = true;
            this.setCurrentOpFilter(true);
            this.filterSpecInstGrid();
        });

        this.subscribeToEventQueueService(this.domain, 'DELETE_SPECIFIC_INSTRUCTION', () => {
            this.deleteSpecificInstruction();
        });

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void{
      this.specificInstructionGridHelper = new GridHelper(this.angularDataService, this.specificInstructionListGridContainer, this.specificInstructionListGenericName, this.specificInstructionListGridComponent.getGridInstance());
      this.loadData();
    }

    performPostNavigationOperationOnMfgPlan() {
        this.domain.clearDomain();
        this.domain.operationStepsLoaded = false;
        this.getOperationStepsOfRoutingUnderMFGPlan();
        this.domain.goToFormViewWithSingleInst = true;
        this.loadData();
    }

    canEditSpecificInstruction() {
        return !(
            this.domain.accessType != 'E' ||
            lodash.get(this.domain, 'currentSelectedSpecificInstructionRecord.RStatus', 'A') == 'I' ||
            (this.isFromMfgPlan && lodash.get(this, 'mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus', 'NEW') != 'NEW') ||
            (!this.isFromMfgPlan && lodash.get(this, 'mdManufacturingPlanDomain.currentSelectedRecord.planNumber', null) != null) ||
            (this.isFromMfgPlan && lodash.get(this, 'mdManufacturingPlanDomain.currentSelectedRecord.planNumber', null)
                != lodash.get(this.domain, 'currentSelectedSpecificInstructionRecord.planNumber', null))
        ) && this.canEditSpecInst();
    }

    loadData() {
        if (this.isInMfgPlanSpecificInstruction()) {
            if (this.domain.specificInstructionGridData && this.domain.specificInstructionGridData.length < 1) {
                this.getSpecificInstructionForPlan("List",this);
            } else {
                this.filterSpecInstGrid();
            }
        } else if (this.domain.specificInstructionGridData) {
            this.specificInstructionGridData = lodash.cloneDeep(this.domain.specificInstructionGridData);
            //needs to be the filtered list
            this.mapSource = new DataSource({
                "store":    this.specificInstructionGridData.slice(),
                "paginate": false
            });
        } else {
            this.specificInstructionGridData = [];
            //needs to be the filtered list
            this.mapSource = new DataSource({
                "store":    [],
                "paginate": false
            });
        }
        this.specificInstrucionListGridConfig = this.listGetGridConfig();
    }

    listGetGridConfig() {
        //Load default config from Grid Component
        let gridConfig = GridComponent.getGridDefaultConfig(this.specificInstructionListGridContainer);
        gridConfig.columns = this.specificInstructionListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 10
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady Here in content ready');
            console.log("onContentReady Here in content ready");
            e.component.beginUpdate();
            superOnContentReady(e);
            let dataGrid = this.specificInstructionListGridComponent.getGridInstance();
            //let dataGrid = e.component;

            if (this.specificInstructionGridData && this.specificInstructionGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = this.domain.currentSelectedSpecificInstructionRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if ( (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {})) ||
                        (this.domain.specificInstructionListRefresh && this.domain.showCurrentOperationSelected)) && !this.isAllInstructionMismatchedWithOperationStep) {
                    e.component.selectRowsByIndexes([0]);
                    let specificInstructionRowData = e.component.getSelectedRowsData()[0];
                    if (specificInstructionRowData) {
                        this.domain.currentSelectedSpecificInstructionRecord = specificInstructionRowData;
                        this.domain.currentRecordIndex = 0;
                    }
                } else if ( lastSelectedRow ) {
                    // e.component.selectRows(this.domain.currentSelectedSpecificInstructionRecord, false);
                    this.changeSelectedRow();
                }
                this.domain.specificInstructionListRefresh = false;

                if(this.mapSource){
                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);
                this.domain.currentSpecificInstructionGridResults = this.mapSource.store() ? (this.mapSource.store() as any)._array : [];
                let self_ = this;
                if (filter || sortOptions) {
                    self_.mapSource.load()
                        .then(function (items) {
                            $log.info('My filtered datasource', items);
                            self_.domain.currentSpecificInstructionGridResults = items;
                            if (!self_.domain.firstLoad && !self_.isAllInstructionMismatchedWithOperationStep) {
                                self_.domain.currentRecordIndex = items.findIndex(row => row.snSpecInstructionsPk == self_.domain.currentSelectedSpecificInstructionRecord.snSpecInstructionsPk);
                                if (self_.domain.currentRecordIndex == -1) {
                                    self_.domain.currentRecordIndex = 0;
                                }
                                self_.domain.currentSelectedSpecificInstructionRecord = self_.domain.currentSpecificInstructionGridResults[self_.domain.currentRecordIndex];
                                e.component.selectRows(self_.domain.currentSelectedSpecificInstructionRecord, false);
                            } else {
                                self_.domain.firstLoad = false;
                            }
                        });
                }
            }

                $log.info("Here is the currentSpecificInstructionGridResults", this.domain.currentSpecificInstructionGridResults);
                console.log("Here is the currentSpecificInstructionGridResults", this.domain.currentSpecificInstructionGridResults);
            }
            if (this.mdManufacturingPlanDomain.currentSelectedRoutingOperationStep && !this.isAllInstructionMismatchedWithOperationStep) {
                this.domain.currentRecordIndex = this.domain.currentSpecificInstructionGridResults.findIndex(row => {
                    return row.operationCode === this.mdManufacturingPlanDomain.currentSelectedRoutingOperationStep.operationCode
                        && row.stepOrder === this.mdManufacturingPlanDomain.currentSelectedRoutingOperationStep.stepOrder
                        && row.stepOrderSub === this.mdManufacturingPlanDomain.currentSelectedRoutingOperationStep.stepOrderSub;
                });
                if (this.domain.currentRecordIndex != -1) {
                    this.domain.currentSelectedSpecificInstructionRecord = this.domain.currentSpecificInstructionGridResults[this.domain.currentRecordIndex];
                    e.component.selectRows(this.domain.currentSelectedSpecificInstructionRecord, false);
                } else {
                    this.deselectAllRows();
                    this.domain.currentSelectedSpecificInstructionRecord = {};
                }
                this.mdManufacturingPlanDomain.currentSelectedRoutingOperationStep = null;
            }
            this.isAllInstructionMismatchedWithOperationStep = false;
            e.component.endUpdate();
        };

        //let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
           // superOnRowScroll(e);
            const data = e.selectedRowsData[0];
            if(data){
                this.domain.currentSelectedSpecificInstructionRecord = data;
                if (data.specInstSn && data.specInstSn > 0) {
                    this.checkAndSubscribeToLock(data.specInstSn);
                }
            }
            this.domain.currentRecordIndex = ( this.domain.currentSpecificInstructionGridResults && this.domain.currentSpecificInstructionGridResults.length > 0) ? this.domain.currentSpecificInstructionGridResults.findIndex(row => row.snSpecInstructionsPk == this.domain.currentSelectedSpecificInstructionRecord.snSpecInstructionsPk)
                : (this.domain.currentRecordIndex != null ? this.domain.currentRecordIndex : -1);
            this.domain.createNewDisable = !this.canCreateSpecificInstruction();
            this.domain.deleteDisable = !this.canEditSpecInst();
            this.domain.isCopyHeaderDisable = true; // no functionality was implemented in this screen to copy a row
            this.domain.auditTrailDisable = true; // no functionality was implemented in this screen to show audit for a row
            this.specificInstructionListGridCanEdit = !this.canEditSpecificInstruction();
            this.scrollToSelectedListRow(e.component, this.domain.currentRecordIndex);
            // }
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    if (!this.isInMfgPlanSpecificInstruction()) {
                        this.navigate(['/app/codemaintenance/specificinstruction/specificinstructiondetails'], {});
                    } else {
                        this.navigate(['/app/masterdata/mdmanufacturingplan/mdmanufacturingplanspecificinstructions/mfgspecificinstructiondetails'], {});
                    }
                } else {
                    this.domain.currentSelectedSpecificInstructionRecord = e.data;
                    this.domain.currentRecordIndex = ( this.domain.currentSpecificInstructionGridResults && this.domain.currentSpecificInstructionGridResults.length > 0) ? this.domain.currentSpecificInstructionGridResults.findIndex(row => row.snSpecInstructionsPk == this.domain.currentSelectedSpecificInstructionRecord.snSpecInstructionsPk)
                        : (this.domain.currentRecordIndex != null ? this.domain.currentRecordIndex : -1);
                    // this.changeSelectedRow();
                    if (this.isInMfgPlanSpecificInstruction() && !this.domain.showCurrentOperationSelected) {
                        this.domain.syncOperationStepSelection = true;
                        this.selectOperationStepBasedOnSelectedInstructionRecord();
                    }
                }
            }
        };

        gridConfig.stateStoring = this.specificInstructionGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.specificInstructionGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.specificInstructionListGridComponent.getGridInstance();
        const recordIndex = (this.specificInstructionGridData || []).findIndex(row =>
            row.snSpecInstructionsPk === this.domain.currentSelectedSpecificInstructionRecord?.snSpecInstructionsPk
        );

        if (recordIndex >= 0) {
            dataGrid.selectRowsByIndexes([recordIndex]).then(() => {
                setTimeout(() => {
                    GridHelper.scrollToSelectedListRowAndPage(dataGrid, recordIndex, this.specificInstructionGridData[recordIndex]);
                }, 300);
            });
        }
    }

    // scrollToSelectedListRow ( dataGrid, rowIndex ) {
    //     let pgSize = dataGrid.pageSize();
    //     let pageIndex = Math.floor( rowIndex / pgSize );
    //     if ( pageIndex !== dataGrid.pageIndex() ) {
    //         dataGrid.pageIndex( pageIndex );
    //     }
    // }

    deselectAllRows() {
        let dataGrid = this.specificInstructionListGridComponent.getGridInstance();
        var keys = dataGrid.getSelectedRowKeys();
        // this.domain.currentRecordIndex = -1;
        dataGrid.deselectRows(keys);
    }

    getSnSetUp () {
        if(isObjectNullOrEmpty(this.domain.snSetupObj)) {
               this.specificInstructionListService.getSnSetup().subscribe( data =>{
            if ( data.message ) {
                this.warningMessage = data.message;
                showModal("#specificInstructionWarningModal");
            } else {
                this.domain.snSetupObj = data.snSetup;
            }
        } );
        }
    }

    filterSpecInstGrid(firstLoad?) {
        if (this.domain.showCurrentOperationSelected && !this.objectIsEmpty(this.domain.selectedStep)) {
            this.specificInstructionGridData = this.domain.specificInstructionGridData.filter(record =>
                (record.operationCode == this.domain.selectedStep.operationCode || record.operationCode == null) &&
                (record.stepOrder == this.domain.selectedStep.stepOrder && record.stepOrderSub == this.domain.selectedStep.stepOrderSub) && record.planNumber == this.domain.selectedStep.planNumber && record.planRevision == this.domain.selectedStep.planRevision);

            if (this.specificInstructionGridData.length == 0 && this.domain.selectedStep.commonOperation == 'T' && this.domain.selectedStep.cloneAssociatedSpecInst == 'F') {
                this.specificInstructionGridData = this.domain.specificInstructionGridData.filter(record => (
                    record.operationCode == this.domain.selectedStep.operationCode &&
                    record.partNumber == this.domain.snSetupObj.substPartNumber &&
                    record.workOrder == this.domain.snSetupObj.substWorkOrder &&
                    (record.stepOrder ==  this.domain.selectedStep.stepOrder || isNullOrEmpty(record.stepOrder)) &&
                    (record.stepOrderSub ==  this.domain.selectedStep.stepOrderSub || isNullOrEmpty(record.stepOrderSub))
                ));
            }

            this.domain.currentSelectedSpecificInstructionRecord = {};
            if (firstLoad) {
                this.domain.firstLoad = true;
            }
            if (this.specificInstructionGridData.length >= 1) {
                this.domain.currentSelectedSpecificInstructionRecord = this.specificInstructionGridData[0];
                this.domain.currentRecordIndex = ( this.domain.currentSpecificInstructionGridResults && this.domain.currentSpecificInstructionGridResults.length > 0)
                    ? this.domain.currentSpecificInstructionGridResults.findIndex(row => row.snSpecInstructionsPk == this.domain.currentSelectedSpecificInstructionRecord.snSpecInstructionsPk)
                    : (this.domain.currentRecordIndex != null ? this.domain.currentRecordIndex : -1);
                if (this.domain.goToFormViewWithSingleInst && this.specificInstructionGridData.length == 1) {
                    document.getElementById("tab_2_spec").click();
                }
            } else {
                this.clearLockStateAndUnsubscribe();
            }
        } else {
            this.specificInstructionGridData = lodash.cloneDeep(this.domain.specificInstructionGridData);
        }
        if (this.domain.syncSpecificInstructionSelection) {
            this.selectSpecificInstBasedOnOperationStepGridRecord();
        }

        this.mapSource = new DataSource({
            "store":    this.specificInstructionGridData.slice(),
            "paginate": false
        });
    }

    deleteSpecificInstruction () {
        this.specificInstructionRecord = lodash.cloneDeep( this.domain.currentSelectedSpecificInstructionRecord );
        this.specificInstructionRecord.RStatus = "I";
        this.processToDeleteSpcificIns();
    }

    processToDeleteSpcificIns() {
        let params = {
            "specInstructions": this.specificInstructionRecord,
        };
        this.angularDataService.deletespecificinstructiondata(params).pipe(map(response => response.body )).subscribe( data =>{
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                showModal("#specificInstructionWarningModal");
            } else {
                this.angularDataService.recordNotify({
                    businessUnit: this.userData.businessUnit,
                    loginId: this.userData.loginId,
                    lockSN: this.specificInstructionRecord.specInstSn,
                    lockValue: null,
                    moduleCode: this.domain.recordLockModuleCode
                }).subscribe();
                let rowIndex = this.specificInstructionGridData.findIndex(rec => {
                    return rec.snSpecInstructionsPk == this.domain.currentSelectedSpecificInstructionRecord.snSpecInstructionsPk;
                });
                this.specificInstructionGridData.splice( rowIndex, 1);
                if (rowIndex == this.specificInstructionGridData.length) {
                    rowIndex--;
                }

                let dataGrid = this.specificInstructionListGridComponent.getGridInstance();
                this.domain.specificInstructionGridData = lodash.cloneDeep(this.specificInstructionGridData);
                dataGrid.refresh();

                if (rowIndex >= 0) {
                    this.domain.currentSelectedSpecificInstructionRecord = this.specificInstructionGridData[rowIndex];
                    this.domain.currentRecordIndex = rowIndex;
                    this.domain.createNewDisable = !this.canCreateSpecificInstruction();
                    this.domain.isCopyHeaderDisable = true;
                    this.domain.auditTrailDisable = true;
                    this.specificInstructionListGridCanEdit = !this.canEditSpecificInstruction();
                    dataGrid.selectRowsByIndexes([rowIndex]);
                }
            }
        });
    }

    selectSpecificInstBasedOnOperationStepGridRecord() {
        if (this.isInMfgPlanSpecificInstruction() && this.domain.isListCreatedOutsideOfPlan) {
            return;
        }

        this.domain.syncSpecificInstructionSelection = false;
        this.isAllInstructionMismatchedWithOperationStep = true; // to prevent selecting the first instruction in onContentReady()
        let selectedSpecificInstRecords = this.getMatchedSpecificInstRows();
        this.domain.currentSelectedSpecificInstructionRecord = {};
        this.domain.currentRecordIndex = -1;
        if (selectedSpecificInstRecords.length > 0) {
            this.isAllInstructionMismatchedWithOperationStep = false;
            this.domain.currentSelectedSpecificInstructionRecord = selectedSpecificInstRecords[0];
            this.domain.currentRecordIndex = this.domain.currentSpecificInstructionGridResults.findIndex(row =>
                row.snSpecInstructionsPk == this.domain.currentSelectedSpecificInstructionRecord.snSpecInstructionsPk);
        } else {
            this.deselectAllRows();
        }
    }

    getMatchedSpecificInstRows() {
        let selectedRowsData:any[] = [];
        selectedRowsData = this.specificInstructionGridData.filter(item => item.operationCode == this.domain.selectedStep.operationCode
            && item.stepOrder == this.domain.selectedStep.stepOrder
            && item.stepOrderSub == this.domain.selectedStep.stepOrderSub);

        selectedRowsData = (selectedRowsData.length > 0) ? selectedRowsData : this.specificInstructionGridData.filter(item =>
            item.operationCode == this.domain.selectedStep.operationCode
            && isNullOrEmpty(item.stepOrder)
            && isNullOrEmpty(item.stepOrderSub));
        return selectedRowsData;
    }
}

