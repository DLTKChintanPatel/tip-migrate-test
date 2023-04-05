// LINT_TAG 975707EA2C6040E2D98582E50DE953C1F959ACCB3941030F53C22FFA7C151774
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { StateOrName, UIRouter } from '@uirouter/core';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GRID_CONTAINERS_GENERIC_NAMES, LOCAL_STORAGE_KEYS } from '../../../common/enums-angular';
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
import { isNullOrEmpty } from '../../../../utils/objectUtils';
import { map } from 'rxjs/operators';
import DataSource from 'devextreme/data/data_source';
@Component({
	selector: 'specific-instruction-list',
    templateUrl: './specificInstructionList.html'
})
export class SpecificInstructionListComponent extends BaseComponentController implements OnInit, OnDestroy {
    specificInstructionListService: SpecificInstructionListService;
    angularDataService: AngularDataService;
    domain: SpecificInstructionDomain;
    tipSharedService: TipSharedService;
    angularDataService: AngularDataService;
    uiRouter: UIRouter;
    specificInstructionComponent: SpecificInstructionComponent;
    specificInstructionListGridContainer: string;
    specificInstructionListGenericName: string;
    specificInstructionRecord: any;
    specificInstructionGridData: any[];
    mapSource: DataSource;
    specificInstrucionListGridConfig: any;
    mdManufacturingPlanDomain: MdManufacturingPlanDomain;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild('specificInstructionListGridComponent') specificInstructionListGridComponent: GridComponent;
    isAllInstructionMismatchedWithOperationStep: any;
    specificInstructionListGridCanEdit: boolean;
    specificInstructionGridHelper: any;
    
    constructor(specificInstructionListService: SpecificInstructionListService, angularDataService: AngularDataService , specificInstructionDomain: SpecificInstructionDomain, mdManufacturingPlanDomain: MdManufacturingPlanDomain, tipSharedService: TipSharedService, uiRouter: UIRouter, angularDataService: AngularDataService, specificInstructionComponent: SpecificInstructionComponent) {
        super("specificinstructionlist", angularDataService, uiRouter, specificInstructionDomain,  tipSharedService);
        super.activate();
        this.specificInstructionListService = specificInstructionListService;
        this.angularDataService = angularDataService;
        this.domain = specificInstructionDomain;
        this.tipSharedService = tipSharedService;
        this.angularDataService = angularDataService;
        this.uiRouter = uiRouter;
        this.specificInstructionComponent = specificInstructionComponent;
        this.mdManufacturingPlanDomain = mdManufacturingPlanDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain.saveDataDisable = true;
        if (!this.specificInstructionComponent.isFromMfgPlan) {
            this.domain.createNewDisable = !this.specificInstructionComponent.canCreateSpecificInstruction();
        }
        this.getSnSetUp();
        this.domain.deleteDisable = !this.specificInstructionComponent.canEditSpecInst();
        this.domain.isCopyHeaderDisable = true;
        this.domain.reactivateDisable = true;
        this.domain.auditTrailDisable = true;
        this.specificInstructionListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SPECIFIC_INSTRUCTION_LIST_GRID_CONTAINER;
        this.specificInstructionListGridCanEdit = false;
        this.specificInstructionListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SPECIFIC_INSTRUCTION_LIST_GENERIC_NAME;
        this.domain.isCreatingNewSpecificInstruction = false;
        let self1 = this;
        this.specificInstructionRecord = this.domain.currentSelectedSpecificInstructionRecord ? this.domain.currentSelectedSpecificInstructionRecord : {};

        if (this.specificInstructionComponent.isInMfgPlanSpecificInstruction()) {
            if (!this.tipSharedService.stateInfoService.getPreviousState().includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions")) {
                this.domain.clearDomain();
            }
            self1.domain.operationStepsLoaded = false;
            this.specificInstructionComponent.getOperationStepsOfRoutingUnderMFGPlan();
            this.domain.createNewDisable =  !this.specificInstructionComponent.canCreateSpecificInstruction();
            this.domain.deleteDisable = !this.specificInstructionComponent.canEditSpecInst();
        } else if (!this.tipSharedService.stateInfoService.getPreviousState().includes("app.codemaintenance.specificinstruction")) {
            this.domain.clearDomain();
        }

        this.subscribeToEventQueueService(this.domain, 'SPECIFIC_INSTRUCTION_RECORD_CHANGED', () => {
            self1.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, 'CREATE_SPECIFIC_INSTRUCTION', () => {
            this.domain.createNewRecord = true;
            this.uiRouter.stateService.go(self1.specificInstructionComponent.urlNavigateToDetails);
        });

        this.subscribeToEventQueueService(this.domain, 'SPECIFIC_INSTRUCTION_RECORD_UPDATED', () => {
            self1.loadData();
        });

        this.subscribeToEventQueueService(this.domain, 'MANUFACTURING_PLAN_RECORD_CHANGED', () => {
            self1.domain.clearDomain();
            self1.domain.operationStepsLoaded = false;
            self1.specificInstructionComponent.getOperationStepsOfRoutingUnderMFGPlan();
            self1.domain.goToFormViewWithSingleInst = true;
            self1.loadData();
        });

        this.subscribeToEventQueueService(this.domain, 'CURRENT_OPERATION_SWITCH_TOGGLED', () => {
            self1.domain.goToFormViewWithSingleInst = true;
            self1.filterSpecInstGrid();
        });

        this.subscribeToEventQueueService(this.domain, 'OPERATION_STEP_SELECTION_CHANGED', () => {
            self1.domain.goToFormViewWithSingleInst = true;
            self1.domain.specificInstructionListRefresh = true;
            self1.filterSpecInstGrid();
        });

        this.subscribeToEventQueueService(this.domain, 'DELETE_SPECIFIC_INSTRUCTION', () => {
            self1.deleteSpecificInstruction();
        });

    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void{
      this.specificInstructionGridHelper = new GridHelper(this.angularDataService, this.specificInstructionListGridContainer, this.specificInstructionListGenericName, this.specificInstructionListGridComponent.getGridInstance());
      this.loadData();
    }
    canEditSpecificInstruction() {
        return !(
            this.domain.accessType != 'E' ||
            lodash.get(this.domain, 'currentSelectedSpecificInstructionRecord.RStatus', 'A') == 'I' ||
            (this.specificInstructionComponent.isFromMfgPlan && lodash.get(this, 'mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus', 'NEW') != 'NEW') ||
            (!this.specificInstructionComponent.isFromMfgPlan && lodash.get(this, 'mdManufacturingPlanDomain.currentSelectedRecord.planNumber', null) != null) ||
            (this.specificInstructionComponent.isFromMfgPlan && lodash.get(this, 'mdManufacturingPlanDomain.currentSelectedRecord.planNumber', null)
                != lodash.get(this.domain, 'currentSelectedSpecificInstructionRecord.planNumber', null))
        ) && this.specificInstructionComponent.canEditSpecInst();
    }

    loadData() {
        if (this.specificInstructionComponent.isInMfgPlanSpecificInstruction()) {
            if (this.domain.specificInstructionGridData && this.domain.specificInstructionGridData.length < 1) {
                this.getSpecificInstructionForPlan();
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
        this.specificInstrucionListGridConfig = this.listGetGridConfig(this);
    }

    getSpecificInstructionForPlan() {
        if (this.mdManufacturingPlanDomain.currentSelectedRecord.businessUnit == null) {
            return;
        }
        let params = {
            "planNumber":   this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber,
            "planRevision": this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision,
            "businessUnit": this.mdManufacturingPlanDomain.currentSelectedRecord.businessUnit,
            "rStatus":      "A"
        };
        this.specificInstructionListService.getSpecificInstructiosForPlan(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.specificInstructionList) {
                    this.domain.specificInstructionGridData = data.specificInstructionList;
                } else {
                    this.domain.specificInstructionGridData = [];
                }
                this.mapSource = new DataSource({
                    "store":    this.domain.specificInstructionGridData.slice(),
                    "paginate": false
                });
                this.filterSpecInstGrid(true);
            }
        });
    }

    listGetGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = GridComponent.getGridDefaultConfig(this.specificInstructionListGridContainer);
        gridConfig.columns = self.specificInstructionListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        // gridConfig.paging = {
        //     "enabled": false
        // };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.specificInstructionListGridComponent.getGridInstance();

            if (this.specificInstructionGridData && this.specificInstructionGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedSpecificInstructionRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if ( (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {})) ||
                        (this.domain.specificInstructionListRefresh && this.domain.showCurrentOperationSelected)) && !this.isAllInstructionMismatchedWithOperationStep) {
                    e.component.selectRowsByIndexes([0]);
                    self.specificInstructionRowData = e.component.getSelectedRowsData()[0];
                    if (self.specificInstructionRowData) {
                        self.domain.currentSelectedSpecificInstructionRecord = self.specificInstructionRowData;
                        self.domain.currentRecordIndex = 0;
                    }
                } else if ( lastSelectedRow ) {
                    // e.component.selectRows(this.domain.currentSelectedSpecificInstructionRecord, false);
                    self.changeSelectedRow();
                }
                this.domain.specificInstructionListRefresh = false;

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentSpecificInstructionGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentSpecificInstructionGridResults = items;
                            if (!self.domain.firstLoad && !this.isAllInstructionMismatchedWithOperationStep) {
                                self.domain.currentRecordIndex = items.findIndex(row => row.snSpecInstructionsPk == self.domain.currentSelectedSpecificInstructionRecord.snSpecInstructionsPk);
                                if (self.domain.currentRecordIndex == -1) {
                                    self.domain.currentRecordIndex = 0;
                                }
                                self.domain.currentSelectedSpecificInstructionRecord = self.domain.currentSpecificInstructionGridResults[self.domain.currentRecordIndex];
                                e.component.selectRows(self.domain.currentSelectedSpecificInstructionRecord, false);
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
            if (self.mdManufacturingPlanDomain.currentSelectedRoutingOperationStep && !this.isAllInstructionMismatchedWithOperationStep) {
                self.domain.currentRecordIndex = self.domain.currentSpecificInstructionGridResults.findIndex(row => {
                    return row.operationCode === this.mdManufacturingPlanDomain.currentSelectedRoutingOperationStep.operationCode
                        && row.stepOrder === this.mdManufacturingPlanDomain.currentSelectedRoutingOperationStep.stepOrder
                        && row.stepOrderSub === this.mdManufacturingPlanDomain.currentSelectedRoutingOperationStep.stepOrderSub;
                });
                if (self.domain.currentRecordIndex != -1) {
                    self.domain.currentSelectedSpecificInstructionRecord = self.domain.currentSpecificInstructionGridResults[self.domain.currentRecordIndex];
                    e.component.selectRows(this.domain.currentSelectedSpecificInstructionRecord, false);
                } else {
                    self.deselectAllRows();
                    self.domain.currentSelectedSpecificInstructionRecord = {};
                }
                self.mdManufacturingPlanDomain.currentSelectedRoutingOperationStep = null;
            }
            this.isAllInstructionMismatchedWithOperationStep = false;
        };

        //let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
           // superOnRowScroll(e);
            const data = e.selectedRowsData[0];
            this.domain.currentSelectedSpecificInstructionRecord = data;
            this.domain.currentRecordIndex = ( this.domain.currentSpecificInstructionGridResults && this.domain.currentSpecificInstructionGridResults.length > 0) ? this.domain.currentSpecificInstructionGridResults.findIndex(row => row.snSpecInstructionsPk == this.domain.currentSelectedSpecificInstructionRecord.snSpecInstructionsPk)
                : (this.domain.currentRecordIndex != null ? this.domain.currentRecordIndex : -1);
            this.domain.createNewDisable = !this.specificInstructionComponent.canCreateSpecificInstruction();
            this.domain.deleteDisable = !this.specificInstructionComponent.canEditSpecInst();
            this.domain.isCopyHeaderDisable = true; // no functionality was implemented in this screen to copy a row
            this.domain.auditTrailDisable = true; // no functionality was implemented in this screen to show audit for a row
            this.specificInstructionListGridCanEdit = !this.canEditSpecificInstruction();
            // }
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    if (!this.specificInstructionComponent.isInMfgPlanSpecificInstruction()) {
                        this.uiRouter.stateService.go('app.codemaintenance.specificinstruction.specificinstructiondetails');
                    } else {
                        this.uiRouter.stateService.go('app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructiondetails');
                    }
                } else {
                    this.domain.currentSelectedSpecificInstructionRecord = e.data;
                    this.domain.currentRecordIndex = ( this.domain.currentSpecificInstructionGridResults && this.domain.currentSpecificInstructionGridResults.length > 0) ? this.domain.currentSpecificInstructionGridResults.findIndex(row => row.snSpecInstructionsPk == this.domain.currentSelectedSpecificInstructionRecord.snSpecInstructionsPk)
                        : (this.domain.currentRecordIndex != null ? this.domain.currentRecordIndex : -1);
                    // this.changeSelectedRow();
                    if (this.specificInstructionComponent.isInMfgPlanSpecificInstruction() && !this.domain.showCurrentOperationSelected) {
                        this.domain.syncOperationStepSelection = true;
                        this.specificInstructionComponent.selectOperationStepBasedOnSelectedInstructionRecord();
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
        // if (this.domain.currentSelectedSpecificInstructionRecord) {
        dataGrid.selectRows(this.domain.currentSelectedSpecificInstructionRecord, false);
        // }
        // if (this.domain.currentRecordIndex > -1) {
        //     this.scrollToSelectedListRow(dataGrid, this.domain.currentRowIndex);
        //     let element = dataGrid.getRowElement(this.domain.currentRowIndex);
        //     dataGrid.getScrollable().scrollToElement(element);
        // }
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
        this.specificInstructionListService.getSnSetup().subscribe( data =>{
            if ( data.message ) {
                this.warningMessage = data.message;
                showModal("#specificInstructionWarningModal");
            } else {
                this.domain.snSetupObj = data.snSetup;
            }
        } );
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
                    record.workOrder == this.domain.snSetupObj.substWorkOrder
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
                    this.domain.createNewDisable = !this.specificInstructionComponent.canCreateSpecificInstruction();
                    this.domain.isCopyHeaderDisable = true;
                    this.domain.auditTrailDisable = true;
                    this.specificInstructionListGridCanEdit = !this.canEditSpecificInstruction();
                    dataGrid.selectRowsByIndexes([rowIndex]); 
                }
            }
        });
    }

    selectSpecificInstBasedOnOperationStepGridRecord() {
        if (this.specificInstructionComponent.isInMfgPlanSpecificInstruction() && this.domain.isListCreatedOutsideOfPlan) {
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

