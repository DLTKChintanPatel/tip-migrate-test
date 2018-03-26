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
        // this.fromBroadcast= false
        // if(this.internalUserOrAdmin){
        //     this.qyeryButton = true;
        // }else{
        //     this.qyeryButton = false;
        // }

        var self = this;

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
        if (this.domain.originalOperationGridData) {
            this.workOrderOperationsList = this.domain.originalOperationGridData;
            this.sfeOperationsGridData = this.workOrderOperationsList;
        }

       this.domain.originalOperationGridData = this.workOrderOperationsList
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
    	    if (this.domain.currentOperationInfo && this.domain.currentOperationInfo.woOperationStepRecord) {
                let selectedRow = this.domain.currentOperationInfo.woOperationStepRecord;
                this.changeSelectedRow(selectedRow);
	       }
        }
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            // self.domain.clear();
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            let selectedRow = e.data;
            super.setCurrentOperation(selectedRow, this.parentScope);
            this.changeSelectedRow(selectedRow);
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

    // performValidationForSelectedRow(selectedRow){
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
                    if((this.domain.currentOperationInfo.hasBeenOverridden && this.domain.currentOperationInfo.woOperationStepRecord.stepOrder == selectedRow.stepOrder && this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub == selectedRow.stepOrderSub && this.domain.currentOperationInfo.woOperationStepRecord.operationCode == selectedRow.operationCode) ||data.hasSkills){
                        if(selectedRow.operationStatus != "C"){
                            //process
                            this.enableDisableSubmenuElementsBasedOnSelectedRow(selectedRow)
                            this.domain.currentOperationInfo.isOperationEditable = true
                            this.domain.currentOperationInfo.isOperationReadOnly = false
                            this.domain.currentOperationInfo.operation = data.operationRecord
                            this.domain.currentOperationInfo.woOperationStepRecord = selectedRow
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

    // navigateToIdentificationTab(rowData) {
    //     let params = { ncDTO: rowData, fromState: this.fromState };
    //     $log.info('navigateToOperations', params);
    //     this.navigateToIdentification(params);
    // }

    changeSelectedRow(selectedRow) {
        $log.info("changeSelectedRow enter");
    	if (this.sfeOperationsGridData) {
            let dataGrid = getGridInstance(this.sfeOperationsGridContainer);
            dataGrid.selectRows(selectedRow, false);
            this.enableDisableSubmenuElementsBasedOnSelectedRow(selectedRow);

    	    if(selectedRow && selectedRow.operationCode ){
    	        if(!super.woIsEditable(this.parentScope) || (selectedRow.operationCode && selectedRow.altOperation != "N")) {
    	            super.disableCompletion(this.parentScope);
    	            super.disableShopData(this.parentScope);
    	            super.disableClockOn(this.parentScope);
    	            super.disableViewTime(this.parentScope);
    	            this.domain.clearOperationDependentData();
    	        }
    	        else if(selectedRow.operationCode){
    	            this.performValidationForSelectedRow(selectedRow)
    	            this.domain.clearOperationDependentData();
    	        }
    	    }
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
