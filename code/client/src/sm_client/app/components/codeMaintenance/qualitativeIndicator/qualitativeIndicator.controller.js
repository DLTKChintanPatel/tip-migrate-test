// LINT_TAG F801E8C2EBDB9EF048BCAE8F1469C1D29A0F75567C5DDC33C4615DC0133A7112
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class QualitativeIndicatorController extends CodeMaintenanceController {
    constructor(qualitativeIndicatorService, dataService, $state, codemaintenancedomain, $stateParams, $q, $scope, $compile) {
        super('qualitativeIndicator', dataService, codemaintenancedomain, $state, $stateParams, $q, $scope);
        this.$compile = $compile;
        this.$scope = $scope;
        super.activate();
        this.gridContainer = 'gridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.qualitativeIndicatorService = qualitativeIndicatorService;
        this.gridInstance = null;
        this.gridConfig = this.getGridConfig(); //Load default config from Grid Component

        this.insertRowData = null; //saves row for reactivate
        //Todo: Add menu item access in AC
        /*Based on menu item access set following flag*/
        // if(!this.userData.menuAccessMap.SRfrmSrPCodeStatus){
        //     this.gridCanEdit = false;
        //     this.warningMessage = "You are not authorized to access QIC Codes";
        //     this.$state.go('error', { data: this.warningMessage });
        // } else if(this.userData.menuAccessMap.SRfrmSrPCodeStatus.accessType == "E"){
        //     this.gridCanEdit = true;
        // } else if(this.userData.menuAccessMap.SRfrmSrPCodeStatus.accessType == "V"){
        //     this.gridCanEdit = false;
        // }
        this.gridCanEdit = true;
        let self = this;
        if (!this.vari) {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
            });
        }
        this.loadQICCodeList();
    }

    getGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.qualitativeIndicatorService.getQualitativeIndicatorGridColumns(this.vari[0], this.$scope, this.$compile);
        gridConfig.editing = {
            mode: 'row'
        }
        gridConfig.bindingOptions = {
            dataSource: 'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',  
            'editing.allowDeleting': 'vm.gridcanedit', 
            'editing.allowAdding': 'vm.gridcanedit', 
        }
        gridConfig.onSelectionChanged = (e) => {    
            $log.info('onSelectionChanged', e);
        }
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        }
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing',e);
            if (e.parentType == 'dataRow' && e.dataField == 'qicDesc') {
                e.editorOptions.maxLength = 50;
            }
            if (e.parentType == 'dataRow' && e.dataField == 'qicCode') {
                e.editorOptions.maxLength = 10;
                e.editorElement.addClass("uppercase"); 
            }
        }
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart',e);
            e.component.columnOption("qicCode", "allowEditing", false);
            if(e.data.businessUnit != this.userData.businessUnit){
                this.warningMessage = 'You are not authorized to edit this QIC code.';
                angular.element('#warningMess').modal('show');
                e.cancel = true; 
            }
        }
        gridConfig.onRowUpdated = (e) => {
            this.saveRow(e.key);
            $log.info('onRowUpdated', e);
        }
        gridConfig.onRowRemoving = (e) => {
            $log.info('onRowUpdated', e);
            if(e.data.businessUnit != this.userData.businessUnit){
                e.cancel = true; 
                this.warningMessage = 'You are not authorized to delete this QIC code.';
                angular.element('#warningMess').modal('show');
            }else{
                let defer = $.Deferred();
                this.deleteRow(e.data, defer);
                e.cancel = defer.promise();
            }
        }
        gridConfig.onRowPrepared = (e) => {
            $log.info('onRowPrepared', e);
        }  
        gridConfig.onInitNewRow = (e) => {
            $log.info('onInitNewRow', e);
            e.data.businessUnit = this.userData.businessUnit;
            e.component.columnOption("qicCode", "allowEditing", true);
            e.component.columnOption("qicDesc", "allowEditing", true);
        }
        gridConfig.onRowUpdating = (e) => {
            $log.info('onRowUpdating', e);
            if(e.newData.qicDesc == ""){
                this.warningMessage = 'Description cannot be left blank.';
                angular.element('#warningMess').modal('show'); 
                e.cancel = true;    
            }   
        }
        gridConfig.onRowInserting = (e) => {
            $log.info('onRowInserting', e);
            if (e.data.qicCode || e.data.qicCode === "" && e.data.qicCode !== ""){
                e.data.qicCode = angular.uppercase(e.data.qicCode);
            }
            if (e.data.qicDesc || e.data.qicDesc === "" && e.data.qicDesc !== ""){
                e.data.qicDesc = angular.uppercase(e.data.qicDesc);
            }
            if(e.data.qicCode && e.data.qicDesc){
                let defer = $.Deferred();
                this.insertRowData = e;
                this.insertRow(e.data, defer, e);
                e.cancel = defer.promise();
            }else{
                if(!e.data.qicCode){
                    this.warningMessage = 'QIC code cannot be left blank.';
                }else{
                    this.warningMessage = 'Description cannot be left blank.';
                }
                angular.element('#warningMess').modal('show'); 
                e.cancel = true;
            }
        }
        gridConfig.onRowInserted = (e) => {
            $log.info('onRowInserted', e);
            var dataGrid = getGridInstance(this.gridContainer);
            var selectedRows = dataGrid.getSelectedRowsData();
            let selectedRow = selectedRows[0];
            let selectedRowIndex = this.qICCodesListGridData.indexOf(selectedRow);
            if(selectedRowIndex != -1){
                this.qICCodesListGridData.splice(selectedRowIndex + 1, 0, e.data); //Insert row into the grid after the selected row.  
                this.qICCodesListGridData.splice(this.qICCodesListGridData.length-1, 1) //Delete the last inserted row which is inserted by grid by default.
            }
        }

        return gridConfig;   
    }

    loadQICCodeList(){
        let params = {
            businessUnit : this.userData.businessUnit,
            allowQueryLbuCodeMaint : this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint
        }
        this.qualitativeIndicatorService.getQICCodesList(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });      
                    // this.warningMessage = "";
                    // angular.element('#warningMess').modal('show');              
                }
                this.qICCodesListGridData = data.srQICCodeList;
        });
    }

    saveRow(row){
        let params = {
            code : row.qicCode,
            description : row.qicDesc,
            isDescriptionChanged : true, 
            loginId : this.userData.loginId,
            businessUnit : this.userData.businessUnit
        }
        this.qualitativeIndicatorService.updateQICCode(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {      
                    this.warningMessage = data.message;
                    angular.element('#warningMess').modal('show'); 
                } else {
                    this.loadQICCodeList();
                }
            });
    }

    deleteRow(row, defer){
        let params = {
            code : row.qicCode,
            description : row.qicDesc,
            doDeleteCode : true, 
            loginId : this.userData.loginId,
            businessUnit : this.userData.businessUnit
        }
        this.qualitativeIndicatorService.deleteQICCodes(params).then(data => {
                $log.info('Received: ', data);
                if (data.message) {  
                    this.warningMessage = data.message;
                    // angular.element('#warningMess').modal('show');
                    defer.reject(this.warningMessage);  
                }else{
                    defer.resolve();
                }
        });
    }
   
    insertRow(row, defer, e){
        let params = {
            code : row.qicCode,
            description : row.qicDesc,
            loginId : this.userData.loginId,
            businessUnit : this.userData.businessUnit
        }
        this.qualitativeIndicatorService.createQICCode(params).then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    if(data.message == "INACTIVE_QUALITY_INDICATOR_CODE_ACCESSED"){
                        $log.info('inactive code message');
                        angular.element('#confirmMess').modal('show');
                        defer.reject("Attempting to reactivate");
                        e.cancel=true;
                    }
                    else{  
                        this.warningMessage = data.message;
                        defer.reject(this.warningMessage);  
                    }
                }else{
                    defer.resolve();
                    this.loadQICCodeList();
                }
        });
    }

    reactivate(){
        $log.info('reactivate QICCode');
        let params ={
            code : this.insertRowData.data.qicCode,
            description : this.insertRowData.data.qicDesc,
            loginId : this.userData.loginId,
            businessUnit : this.userData.businessUnit
        }
        this.qualitativeIndicatorService.reactivateQICCode(params).then(data =>{
            this.insertRowData.data.qicDesc = data.srQICCodes.qicDesc;
            this.insertRowData.data.revisedBy = data.srQICCodes.revisedBy;
            this.insertRowData.data.dateRevised = data.srQICCodes.dateRevised;
            $log.info('Received: ', data);
            this.qICCodesListGridData.splice(this.qICCodesListGridData.length-1, 0, this.insertRowData.data);
            getGridInstance(this.gridContainer).refresh();
        });
    }
    refreshPage(){
        $log.info('reactivate cancelled');
        getGridInstance(this.gridContainer).refresh();
    }

    drilldownRevisedBy(index) {
        let datagrid = getGridInstance(this.gridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.revisedBy, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }
}

export default QualitativeIndicatorController;
