'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring, gridGetSelectedRowsData } from '../../grid/grid.controller';

class SfeListController extends ShopFloorExecutionController {
    constructor(sfeOperationsService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout) {
        super('sfeOperations', dataService, shopfloorexecutiondomain, sfeOperationsService, $state, $stateParams, $q, $scope, $timeout, $location);

        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.sfeOperationsService = sfeOperationsService;
        this.sfeOperationsGridContainer = 'sfeOperationsGridContainer';
        this.sfeOperationsListGenericName = this.enums.SFE_OPERATIONS_LIST_GENERIC_NAME;
        this.parentScope = $scope.$parent.$parent.vm;
        super.viewTimeEnable(this.parentScope);
        this.sfeOperationsGridData = [];
        // if(this.internalUserOrAdmin){
        //     this.qyeryButton = true;
        // }else{
        //     this.qyeryButton = false;
        // }

        let self = this;

        $scope.$on('tip:logout', (event) => {
            $log.info("caList tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        if (this.vari) {
            this.sfeOperationsGridConfig = this.listGetGridConfig(this);
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.sfeOperationsGridConfig = self.listGetGridConfig(self);
            });
        }

        $scope.$on('LOAD_OPERATIONS', function (event, arg) {
            self.loadOperationsList();
        });

        this.loadOperationsList();
        super.enableSerialNumbers(this.parentScope);
        this.hideSideBar();
    }

    loadOperationsList(){
        if(this.domain.selectedWorkOrderData.workOrder && this.domain.selectedWorkOrderData.routeRev){
            let params ={
                workOrder: this.domain.selectedWorkOrderData.workOrder,
                routeRev: this.domain.selectedWorkOrderData.routeRev,
                businessUnit: this.userData.businessUnit,
            }
            this.sfeOperationsService.getOperationsList(params).then(data =>{
                if(data.message){
                    this.warningMessage = data.message
                    this.openWarningModel()
                }
                else{
                    this.workOrderOperationsList = angular.copy(data.workOrderOperationsList)
                    this.domain.originalOperationGridData = this.workOrderOperationsList
                    this.sfeOperationsGridData = data.workOrderOperationsList
                }
            })
        }
    }

    listGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.sfeOperationsService.getListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['editing'] = {
            mode: 'row'
        }
        gridConfig['export'] = {
            enabled: true
        }
        gridConfig['paging'] = {
            pageSize: 10
        }
        gridConfig['height'] = 500
        gridConfig['bindingOptions'] = {
            dataSource: 'vm.results',
        }
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady', e);
            //TODO: add if workorder is CLS
            this.selectGridRowWithLowestStepOrdAndSubStepOrd(this.workOrderOperationsList);
            var selectedRow = gridGetSelectedRowsData(self.sfeOperationsGridContainer);
            if(selectedRow && selectedRow.operationCode ){
                if(!super.woIsEditable(this.parentScope) || (selectedRow.operationCode && selectedRow.altOperation != "N")) {
                    super.disableCompletion(this.parentScope);
                    super.disableShopData(this.parentScope);
                    super.disableClockOn(this.parentScope);
                    super.disableViewTime(this.parentScope);
                    this.domain.currentOperationInfo.isOperationEditable = false;
                    this.domain.currentOperationInfo.isOperationReadOnly = false;
                    this.domain.currentOperationInfo.operation = {};
                    this.domain.currentOperationInfo.woOperationStepRecord = selectedRow;
                    this.domain.clearOperationDependentData();
                    this.domain.setCurrentOperationInfo(selectedRow);
                }
                else if(selectedRow.operationCode){
                    this.performValidationForSelectedRow(selectedRow)
                    this.domain.clearOperationDependentData();
                }
            }
            // if(this.domain.getSfeList().length > 0){

            //     let filter =  dataGrid.getCombinedFilter();
            //     $log.info('filter', filter);
            //     let sortOptions =  dataGrid.getDataSource().sort();

            //     var lastSelectedRow = self.domain.getSelectedListRow();
            //     var keys = dataGrid.getSelectedRowKeys();
            //     if ( keys.length == 0 && lastSelectedRow == null ) {
            //         e.component.selectRowsByIndexes(0);
            //         self.ncRowData = e.component.getSelectedRowsData(0)[0];
            //         self.domain.setSelectedListRow(self.ncRowData);
            //         if (self.ncRowData) {
            //             // super.setHeaderInfo(self.ncRowData, self.parentScope);
            //         }
            //     } else if ( lastSelectedRow ){
            //         this.changeSelectedRow();
            //         super.setHeaderInfo(lastSelectedRow, self.parentScope);
            //     }

            //     self.mapSource.filter(filter ? filter: null);
            //     self.mapSource.sort(sortOptions ? sortOptions:null);

            //     self.domain.setCurrentGridResults(self.mapSource.store()._array);

            //     let self_ = this;
            //     if (filter || sortOptions){
            //         self_.mapSource.load()
            //         .done(function (items) {
            //             $log.info('My filtered datasource', items);
            //             self_.domain.setCurrentGridResults(items);
            //             if(!self_.firstLoad){
            //                 self_.domain.currentRecordIndex = 0;
            //                 self_.setRecord((self.domain.getCurrentGridResults()[self_.domain.currentRecordIndex]), self.parentScope);
            //                 self_.changeSelectedRow();
            //             }
            //             else{
            //                 self_.firstLoad = false;
            //             }
            //             });
            //     }
            // }
        }
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            // self.domain.clear();
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if(!super.woIsEditable(this.parentScope) || (e.data.operationCode && e.data.altOperation != "N")) {
                super.disableCompletion(this.parentScope);
                super.disableShopData(this.parentScope);
                super.disableClockOn(this.parentScope);
                super.disableViewTime(this.parentScope);
                this.domain.currentOperationInfo.isOperationEditable = false;
                this.domain.currentOperationInfo.isOperationReadOnly = false;
                this.domain.currentOperationInfo.operation = {};
                this.domain.currentOperationInfo.woOperationStepRecord = e.data;
            }
            else if(e.data.operationCode){
                this.domain.setCurrentOperationInfo(e.data);
                this.performValidationForSelectedRow(e.data)
            }

        }
        gridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowRemoving', e);
        }
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
        }
        gridConfig['stateStoring'] = initGridStateStoring(self, self.sfeOperationsGridContainer, self.sfeOperationsListGenericName);
        gridConfig['onToolbarPreparing'] = (e) => {
            getToolBarConfig(e, self, self.sfeOperationsGridContainer, self.sfeOperationsListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
            // if ( !self.internalUserOrAdmin ) {
            //     let mr = {
            //         location: "after",
            //         widget: "dxButton",
            //         options: {
            //             hint: self.vari[0].REFRESH,
            //             icon: "refresh",
            //             onClick: function (e) {
            //                 self.refreshData();
            //             }
            //         }
            //     };
            //     e.toolbarOptions.items.push(mr);
            // }
        }
        return gridConfig;
    }

    loadSfeListGrid(params) {
        this.domain.lastQuery = params;
        var self = this;
        this.sfeOperationsGridData = this.dataService.querySfeList(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.data.message) {
                    // self.$state.go('error', { data: data.data.message });
                } else {
                    // self.sfeOperationsGridData = data.data.sfeOperations;
                    // self.mapSource = new DevExpress.data.DataSource({
                    //     store: self.sfeOperationsGridData,
                    //     paginate: false
                    // });
                    // self.domain.pwAdmin = data.data.ncPwadmin;
                    // self.ncPwAdmin = data.data.ncPwadmin;
                    // self.domain.setSfeList(data.data.sfeOperations);
                    // self.domain.currentRecordIndex = 0;
                    // self.firstLoad = true;
                }
                $log.info('RESULTS: ', data);
            });
    }


    performValidationForSelectedRow(selectedRow){
        let params ={
            operationCode: selectedRow.operationCode,
            businessUnit: this.userData.businessUnit,
            masterBusinessUnit: this.userData.masterBusinessUnit,
            loginid: this.userData.loginId,
            workOrder: this.domain.selectedWorkOrderData.workOrder,
            stepOrder: selectedRow.stepOrder? selectedRow.stepOrder.toString():"",
            stepOrderSub: selectedRow.stepOrderSub? selectedRow.stepOrderSub.toString():"",
        }
        this.sfeOperationsService.validateUserSkillLevelForOperation(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message
                this.openWarningModel()
            }
            else{
                if(!data.clockOn){
                    super.deactiveClockOn(this.parentScope)
                    if((this.domain.currentOperationInfo.hasBeenOverridden && this.domain.currentOperationInfo.woOperationStepRecord.stepOrder == e.data.stepOrder && this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub == e.data.stepOrderSub && this.domain.currentOperationInfo.woOperationStepRecord.operationCode == e.data.operationCode) ||data.hasSkills){
                        if(selectedRow.operationStatus != "C"){
                            //process
                            this.enableDisableSubmenuElementsBasedOnSelectedRow(selectedRow)
                            this.domain.currentOperationInfo.isOperationEditable = true
                            this.domain.currentOperationInfo.isOperationReadOnly = false
                            this.domain.currentOperationInfo.operation = data.operationRecord
                            this.domain.currentOperationInfo.woOperationStepRecord = selectedRow
                            // if((data.operationRecord && data.operationRecord.preventIfPriorIncomplete == "F") || !this.priorStepOrdersIncomplete(selectedRow)){
                            //     if(selectedRow.openNcCount && selectedRow.openNcCount > 0){
                            //         if(data.operationRecord.warnOfOpenNc == "T"){
                            //             // messsage in the other tasks probably
                            //             this.enableDisableSubmenuElementsBasedOnSelectedRow(selectedRow)
                            //             this.domain.currentOperationInfo.isOperationEditable = false
                            //             this.domain.currentOperationInfo.isOperationReadOnly = true
                            //             this.domain.currentOperationInfo.operation = data.operationRecord
                            //             this.domain.currentOperationInfo.woOperationStepRecord = selectedRow
                            //         }
                            //         else if(data.operationRecord.allowProWOpennc == "F"){
                            //             // messsage in the other tasks probably
                            //             this.enableDisableSubmenuElementsBasedOnSelectedRow(selectedRow)
                            //             this.domain.currentOperationInfo.isOperationEditable = false
                            //             this.domain.currentOperationInfo.isOperationReadOnly = true
                            //             this.domain.currentOperationInfo.operation = data.operationRecord
                            //             this.domain.currentOperationInfo.woOperationStepRecord = selectedRow
                            //         }
                            //         else{
                            //             //process
                            //             this.enableDisableSubmenuElementsBasedOnSelectedRow(selectedRow)
                            //             this.domain.currentOperationInfo.isOperationEditable = true
                            //             this.domain.currentOperationInfo.isOperationReadOnly = false
                            //             this.domain.currentOperationInfo.operation = data.operationRecord
                            //             this.domain.currentOperationInfo.woOperationStepRecord = selectedRow
                            //         }
                            //     }
                            //     else{
                            //         //process
                            //         this.enableDisableSubmenuElementsBasedOnSelectedRow(selectedRow)
                            //         this.domain.currentOperationInfo.isOperationEditable = true
                            //         this.domain.currentOperationInfo.isOperationReadOnly = false
                            //         this.domain.currentOperationInfo.operation = data.operationRecord
                            //         this.domain.currentOperationInfo.woOperationStepRecord = selectedRow
                            //     }

                            // }
                            // else if(data.operationRecord && data.operationRecord.preventIfPriorIncomplete == "T" && this.priorStepOrdersIncomplete(selectedRow)){
                            //     $log.info('prior records incomplete')
                            //     // this.disableSubMenu();
                            //     this.domain.currentOperationInfo.isOperationEditable = false
                            //     this.domain.currentOperationInfo.isOperationReadOnly = true
                            //     this.domain.currentOperationInfo.operation = data.operationRecord
                            //     this.domain.currentOperationInfo.woOperationStepRecord = selectedRow
                            // }
                        }
                        else{
                            this.disableSubMenu();
                            this.domain.currentOperationInfo.isOperationEditable = false
                            this.domain.currentOperationInfo.isOperationReadOnly = true
                            this.domain.currentOperationInfo.operation = data.operationRecord
                            this.domain.currentOperationInfo.woOperationStepRecord = selectedRow
                            //Do nothing : No Message provided in Requirments or Wireframe
                        }
                    }
                    else{
                        this.domain.currentOperationInfo.hasBeenOverridden = false
                        this.warningMessage = this.vari[0].USER_DOESNOT_HAVE_SKILL_LEVEL_FOR_OPERATION //Override functionality here will be chnaged in different task
                        this.domain.currentOperationInfo.isOperationEditable = false
                        this.domain.currentOperationInfo.isOperationReadOnly = false
                        this.domain.currentOperationInfo.operation = data.operationRecord
                        this.domain.currentOperationInfo.woOperationStepRecord = selectedRow
                        super.openSkillLevelModal(data, this.parentScope);
                        this.disableSubMenu();
                    }
                }
                else{
                    //Clocked ON
                    this.enableDisableSubmenuElementsBasedOnSelectedRow(selectedRow)
                    super.activeClockOn(this.parentScope)
                    this.domain.currentOperationInfo.isOperationEditable = true
                    this.domain.currentOperationInfo.isOperationReadOnly = false
                    this.domain.currentOperationInfo.operation = data.operationRecord
                    this.domain.currentOperationInfo.woOperationStepRecord = selectedRow
                }
            }
        })
    }

    refreshData() {
        if ( this.domain.lastQuery ) {
            this.loadSfeListGrid(this.domain.lastQuery);
        }
    }

    navigateToIdentificationTab(rowData) {
        let params = { ncDTO: rowData, fromState: this.fromState };
        $log.info('navigateToOperations', params);
        this.navigateToIdentification(params);
    }

    changeSelectedRow(){
        let dataGrid = getGridInstance(this.sfeOperationsGridContainer);
        dataGrid.selectRows(this.domain.selectedListRow, false);
    }

    selectGridRowWithLowestStepOrdAndSubStepOrd(operationsList){
        if(operationsList && operationsList.length > 0){
            let rowToBeSelected = {}
            for(let i=0;i<operationsList.length;i++){
                if(operationsList[i].operationStatus != "C"){
                    rowToBeSelected = operationsList[i]
                    let dataGrid = getGridInstance(this.sfeOperationsGridContainer);
                    dataGrid.selectRows(rowToBeSelected, false);
                    this.enableDisableSubmenuElementsBasedOnSelectedRow(rowToBeSelected);
                    break
                }
            }
        }
    }

    selectLastStepOrdAndSubStepOrd(operationsList){
        if(operationsList && operationsList.length > 0){
            let dataGrid = getGridInstance(this.sfeOperationsGridContainer);
            dataGrid.selectRows(operationsList[operationsList.length - 1], false);
            this.enableDisableSubmenuElementsBasedOnSelectedRow(operationsList[operationsList.length - 1]);
        }
    }

    openWarningModel(){
        angular.element("#sfeOperationListWarnModel").modal("show")
    }

    enableDisableSubmenuElementsBasedOnSelectedRow(row){
        if(!angular.equals(row, {})){
            if(row.altOperation == "N" && row.operationStatus != "C"){
                super.enableCompletion(this.parentScope);
                super.enableShopData(this.parentScope);
                super.enableClockOn(this.parentScope);
                super.enableViewTime(this.parentScope)

            }
            else if(row.altOperation != "N"){
                super.disableCompletion(this.parentScope);
                super.disableShopData(this.parentScope);
                super.disableClockOn(this.parentScope)
                super.disableViewTime(this.parentScope)
                // super.enableClickOn(this.parentScope)
            }



        }
    }

    priorStepOrdersIncomplete(row){
        if(row && this.workOrderOperationsList && this.workOrderOperationsList.length > 1){
            let selectedRowIndex = this.workOrderOperationsList.indexOf(row)
            for(let i=0;i<selectedRowIndex;i++){
                if(this.workOrderOperationsList[i].operationStatus != "C"){
                    break
                }
            }
            return true
        }
        return false
    }

    disableSubMenu(){
        super.disableSubMenu(this.parentScope);
    }

    warningClickOk(){
    }




}

export default SfeListController;
