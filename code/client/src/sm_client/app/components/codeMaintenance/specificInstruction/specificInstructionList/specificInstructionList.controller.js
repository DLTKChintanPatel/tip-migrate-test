// LINT_TAG C1DC319B0044056AD58560206014D57922B603947ACEB8C9418CFC32504D0857
'use strict';
import $log from 'hlog';
import SpecificInstructionController from '../specificInstruction.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';
import lodash from 'lodash';
class SpecificInstructionListController extends SpecificInstructionController {
    constructor(specificInstructionListService, dataService, $state, specificInstructionDomain, $stateParams, $q, $scope, $location, $timeout, mdManufacturingPlanDomain, messageDialogBoxService) {
        super('specificinstructionlist', dataService, specificInstructionDomain, specificInstructionListService, $state, $stateParams, $q, $scope, mdManufacturingPlanDomain, messageDialogBoxService);
        super.activate();
        this.specificInstructionListService = specificInstructionListService;
        this.dataService = dataService;
        this.domain = specificInstructionDomain;
        this.domain.saveDataDisable = true;
        if (!this.isFromMfgPlan) {
            this.domain.createNewDisable = !this.canCreateSpecificInstruction();
        }
        this.getSnSetUp();
        this.domain.deleteDisable = false;
        this.domain.isCopyHeaderDisable = true;
        this.domain.reactivateDisable = true;
        this.domain.auditTrailDisable = true;
        this.specificInstructionListGridContainer = this.enums.SPECIFIC_INSTRUCTION_LIST_GRID_CONTAINER;
        this.specificInstructionListGridCanEdit = false;
        this.specificInstructionListGenericName = this.enums.SPECIFIC_INSTRUCTION_LIST_GENERIC_NAME;
        this.domain.isCreatingNewSpecificInstruction = false;
        let self1 = this;
        this.specificInstructionRecord = this.domain.currentSelectedSpecificInstructionRecord ? this.domain.currentSelectedSpecificInstructionRecord : {};
        this.timeout = $timeout;

        $scope.$on( 'tip:logout', () => {
            $log.info( "specificInstructionList tip:logout" );
            self1.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self1.logout( true );
            } else {
                self1.springlogout();
            }
        } );

        if (this.isInMfgPlanSpecificInstruction()) {
            if (!this.$state.previousState.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions")) {
                this.domain.clearDomain();
            }
            self1.domain.operationStepsLoaded = false;
            this.getOperationStepsOfRoutingUnderMFGPlan();
            this.domain.createNewDisable =  !this.canCreateSpecificInstruction();
            this.domain.deleteDisable = false;
        } else if (!this.$state.previousState.name.includes("app.codemaintenance.specificinstruction")) {
            this.domain.clearDomain();
        }

        this.loadData();

        $scope.$on('SPECIFIC_INSTRUCTION_RECORD_CHANGED', function(event, arg) {
            self1.changeSelectedRow();
        });

        $scope.$on('CREATE_SPECIFIC_INSTRUCTION', () => {
            this.domain.createNewRecord = true;
            $state.go(self1.urlNavigateToDetails);
        });

        $scope.$on('SPECIFIC_INSTRUCTION_RECORD_UPDATED', function(event, arg) {
            self1.loadData();
        });
        $scope.$on('MANUFACTURING_PLAN_RECORD_CHANGED', function(event, arg) {
            self1.domain.clearDomain();
            self1.domain.operationStepsLoaded = false;
            self1.getOperationStepsOfRoutingUnderMFGPlan();
            self1.domain.goToFormViewWithSingleInst = true;
            self1.loadData();
        });

        $scope.$on('CURRENT_OPERATION_SWITCH_TOGGLED', function(event, arg) {
            self1.domain.goToFormViewWithSingleInst = true;
            self1.filterSpecInstGrid();
        });

        $scope.$on( 'OPERATION_STEP_SELECTION_CHANGED', function ( event, args ) {
            self1.domain.goToFormViewWithSingleInst = true;
            self1.domain.specificInstructionListRefresh = true;
            self1.filterSpecInstGrid();
        });

        $scope.$on( 'DELETE_SPECIFIC_INSTRUCTION', function ( event, args ) {
            self1.deleteSpecificInstruction();
        } );

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.specificInstructionGridData.slice(),
            "paginate": false
        });
    }

    canCreateSpecificInstruction() {
        return !(
            this.domain.accessType != 'E' ||
            lodash.get(this.domain, 'currentSelectedSpecificInstructionRecord.RStatus', 'A') == 'I' ||
            (this.isFromMfgPlan && lodash.get(this, 'mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus', 'NEW') != 'NEW') ||
            (this.isFromMfgPlan && (!this.userData.menuAccessMap.SFEfrmManufacturingPlan822 || this.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType != 'E')) ||
            (this.isFromMfgPlan && !this.mdManufacturingPlanDomain.ifMfgPlanLatest())
        );
    }

    canEditSpecificInstruction() {
        return !(
            this.domain.accessType != 'E' ||
            lodash.get(this.domain, 'currentSelectedSpecificInstructionRecord.RStatus', 'A') == 'I' ||
            (this.isFromMfgPlan && lodash.get(this, 'mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus', 'NEW') != 'NEW') ||
            (!this.isFromMfgPlan && lodash.get(this, 'mdManufacturingPlanDomain.currentSelectedRecord.planNumber', null) != null) ||
            (this.isFromMfgPlan && lodash.get(this, 'mdManufacturingPlanDomain.currentSelectedRecord.planNumber', null)
                != lodash.get(this.domain, 'currentSelectedSpecificInstructionRecord.planNumber', null))
        );
    }

    loadData() {
        if (this.isInMfgPlanSpecificInstruction()) {
            if (this.domain.specificInstructionGridData && this.domain.specificInstructionGridData.length < 1) {
                this.getSpecificInstructionForPlan();
            } else {
                this.filterSpecInstGrid();
            }
        } else if (this.domain.specificInstructionGridData) {
            this.specificInstructionGridData = angular.copy(this.domain.specificInstructionGridData);
        } else {
            this.specificInstructionGridData = [];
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
        this.specificInstructionListService.getSpecificInstructiosForPlan(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.specificInstructionList) {
                    this.domain.specificInstructionGridData = data.specificInstructionList;
                } else {
                    this.domain.specificInstructionGridData = [];
                }
                this.mapSource = new DevExpress.data.DataSource({
                    "store":    this.domain.specificInstructionGridData.slice(),
                    "paginate": false
                });
                this.filterSpecInstGrid(true);
            }
        });
    }

    listGetGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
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
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.specificInstructionListGridContainer);

            if (this.specificInstructionGridData && this.specificInstructionGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedSpecificInstructionRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if ( (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {})) ||
                        (this.domain.specificInstructionListRefresh && this.domain.showCurrentOperationSelected)) && !this.isAllInstructionMismatchedWithOperationStep) {
                    e.component.selectRowsByIndexes(0);
                    self.specificInstructionRowData = e.component.getSelectedRowsData(0)[0];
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

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            // if (this.domain.currentSelectedSpecificInstructionRecord.planNumber != null) {
            //     this.domain.createNewDisable = true;
            //     this.domain.deleteDisable = true;
            //     this.domain.isCopyHeaderDisable = true;
            //     this.domain.auditTrailDisable = true;
            //     this.specificInstructionListGridCanEdit = false;
            // } else {
            const data = e.selectedRowsData[0];
            this.domain.currentSelectedSpecificInstructionRecord = data;
            this.domain.currentRecordIndex = ( this.domain.currentSpecificInstructionGridResults && this.domain.currentSpecificInstructionGridResults.length > 0) ? this.domain.currentSpecificInstructionGridResults.findIndex(row => row.snSpecInstructionsPk == this.domain.currentSelectedSpecificInstructionRecord.snSpecInstructionsPk)
                : (this.domain.currentRecordIndex != null ? this.domain.currentRecordIndex : -1);
            this.domain.createNewDisable = !this.canCreateSpecificInstruction();
            this.domain.isCopyHeaderDisable = true; // no functionality was implemented in this screen to copy a row
            this.domain.auditTrailDisable = true; // no functionality was implemented in this screen to show audit for a row
            this.specificInstructionListGridCanEdit = !this.canEditSpecificInstruction();
            // }
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    if (!this.isInMfgPlanSpecificInstruction()) {
                        this.state.go('app.codemaintenance.specificinstruction.specificinstructiondetails');
                    } else {
                        this.state.go('app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructiondetails');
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

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            superOnRowScroll(e);
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.specificInstructionListGridContainer, self.specificInstructionListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.specificInstructionListGridContainer, self.specificInstructionListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.specificInstructionListGridContainer);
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
        let dataGrid = getGridInstance(this.specificInstructionListGridContainer);
        var keys = dataGrid.getSelectedRowKeys();
        // this.domain.currentRecordIndex = -1;
        dataGrid.deselectRows(keys);
    }

    getSnSetUp () {
        this.specificInstructionListService.getSnSetup().then( data =>{
            if ( data.message ) {
                this.warningMessage = data.message;
                angular.element( "#specificInstructionWarningModal" ).modal( 'show' );
            } else {
                this.domain.snSetupObj = data.snSetup;
            }
        } );
    }

    filterSpecInstGrid(firstLoad) {
        if (this.domain.showCurrentOperationSelected && !this.objectIsEmpty(this.domain.selectedStep)) {
            this.specificInstructionGridData = this.domain.specificInstructionGridData.filter(record =>
                (record.operationCode == this.domain.selectedStep.operationCode || record.operationCode == null) &&
                (record.stepOrder == this.domain.selectedStep.stepOrder && record.stepOrderSub == this.domain.selectedStep.stepOrderSub));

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
            this.specificInstructionGridData = angular.copy(this.domain.specificInstructionGridData);
        }
        if (this.isInMfgPlanSpecificInstruction() && this.domain.selectedStep && this.domain.selectedStep.operationCode &&
            this.domain.selectedStep.commonOperation == 'T' && this.domain.selectedStep.cloneAssociatedSpecInst == 'T') {
            this.getSpectInstForPlanZero();
        } else if (this.domain.syncSpecificInstructionSelection) {
            this.selectSpecificInstBasedOnOperationStepGridRecord();
        }

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.specificInstructionGridData.slice(),
            "paginate": false
        });
    }

    getSpectInstForPlanZero() {
        if (this.isNullOrUndefined(this.specificInstructionGridData)) {
            this.specificInstructionGridData = [];
        }

        let params = {
            "operationCode": this.domain.selectedStep.operationCode,
            "businessUnit":  this.userData.businessUnit,
            "rStatus":       "A"
        };

        this.specificInstructionListService.getSpecificInstructionQueryResult(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.specificInstructionList && data.specificInstructionList.length > 0) {
                    data.specificInstructionList.forEach(specInst => {
                        if (specInst.planNumber == 0 && this.domain.snSetupObj && specInst.workOrder == this.domain.snSetupObj.substWorkOrder) {
                            this.specificInstructionGridData.push(specInst);
                        }
                    });
                }
                if (this.domain.syncSpecificInstructionSelection) {
                    this.selectSpecificInstBasedOnOperationStepGridRecord();
                }
            }
        });
    }

    deleteSpecificInstruction () {
        this.specificInstructionRecord = angular.copy( this.domain.currentSelectedSpecificInstructionRecord );
        this.specificInstructionRecord.RStatus = "I";
        this.processToDeleteSpcificIns();
    }

    processToDeleteSpcificIns() {
        let params = {};
        params =  {
            "isSpecificInstructionDetailUpdated":  true,
            "isSpecificInstructionCommentUpdated": false,
            "snSpecificInstruction":               this.specificInstructionRecord
        };
        this.specificInstructionListService.saveOrUpdateSpecificInstructionData( params ).then( data =>{
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element( "#specificInstructionWarningModal" ).modal( "show" );
            } else {
                let rowIndex = this.specificInstructionGridData.findIndex(rec => {
                    return rec.snSpecInstructionsPk == this.domain.currentSelectedSpecificInstructionRecord.snSpecInstructionsPk;
                });
                this.specificInstructionGridData.splice( rowIndex, 1);
                if (rowIndex == this.specificInstructionGridData.length) {
                    rowIndex--;
                }

                let dataGrid = getGridInstance(this.specificInstructionListGridContainer);
                this.domain.specificInstructionGridData = angular.copy(this.specificInstructionGridData);
                dataGrid.refresh();

                if (rowIndex >= 0) {
                    this.timeout(() => {
                        this.domain.currentSelectedSpecificInstructionRecord = this.specificInstructionGridData[rowIndex];
                        this.domain.currentRecordIndex = rowIndex;
                        this.domain.createNewDisable = !this.canCreateSpecificInstruction();
                        this.domain.isCopyHeaderDisable = true;
                        this.domain.auditTrailDisable = true;
                        this.specificInstructionListGridCanEdit = !this.canEditSpecificInstruction();
                        dataGrid.selectRowsByIndexes(rowIndex);
                    }, 75);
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
        let selectedRowsData = [];
        selectedRowsData = this.specificInstructionGridData.filter(item => item.operationCode == this.domain.selectedStep.operationCode
            && item.stepOrder == this.domain.selectedStep.stepOrder
            && item.stepOrderSub == this.domain.selectedStep.stepOrderSub);

        selectedRowsData = (selectedRowsData.length > 0) ? selectedRowsData : this.specificInstructionGridData.filter(item =>
            item.operationCode == this.domain.selectedStep.operationCode
            && this.isNullOrEmpty(item.stepOrder)
            && this.isNullOrEmpty(item.stepOrderSub));
        return selectedRowsData;
    }
}

export default SpecificInstructionListController;
