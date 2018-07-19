'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class CapabilityCodeController extends CodeMaintenanceController {
    constructor(capabilityCodeService, dataService, $state, codemaintenancedomain, $stateParams, $q, $scope, $compile) {
        super('capabilityCode', dataService, codemaintenancedomain, $state, $stateParams, $q, $scope);
        super.activate();
        this.gridContainer = 'gridContainer';
        this.capabilityCodeService = capabilityCodeService;
        this.userData = this.dataService.getUser().getUserData();
        this.gridInstance = null;
        this.gridConfig = this.getGridConfig();
        this.$scope = $scope;
        this.$compile = $compile;

        this.insertRowData = null; //saves row data for reactivate.

        /*Based on menu item access set following flag*/
        if(!this.userData.menuAccessMap.SRfrmSrPCodeStatus467){
            this.gridCanEdit = false;
            this.warningMessage = "You are not authorized to access Capability Codes";
            this.$state.go('error', { data: this.warningMessage });
        } else if(this.userData.menuAccessMap.SRfrmSrPCodeStatus467.accessType == "E"){
            this.gridCanEdit = true;
        } else if(this.userData.menuAccessMap.SRfrmSrPCodeStatus467.accessType == "V"){
            this.gridCanEdit = false;
        }
        let self = this;
        if (!this.vari) {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
            });
        }

        this.loadCapabilityList();
    }

    getGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.getCapabilityCodeGridColumns(this.vari[0]);
        gridConfig['editing'] =  {
            mode: 'row'
        }
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',  
            'editing.allowDeleting': 'vm.gridcanedit', 
            'editing.allowAdding': 'vm.gridcanedit', 
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        }
        gridConfig['onEditorPreparing'] = (e) => {
            $log.info('onEditorPreparing',e);
            if (e.parentType == 'dataRow' && e.dataField == 'statusDesc') {
                e.editorOptions.maxLength = 50;
            }
            if (e.parentType == 'dataRow' && e.dataField == 'statusCode') {
                e.editorOptions.maxLength = 6;
                e.editorElement.addClass("uppercase"); 
            }
        }
        gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart',e);
            e.component.columnOption("statusCode", "allowEditing", false);
            if(e.data.businessUnit != this.userData.businessUnit){
                this.warningMessage = 'You are not authorized to edit this Capability code.';
                angular.element('#warningMess').modal('show');
                e.cancel = true; 
            }
        }
        gridConfig['onRowUpdated'] = (e) => {
            this.saveRow(e.key);
            $log.info('onRowUpdated', e);
        }
        gridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowUpdated', e);
            if(e.data.businessUnit != this.userData.businessUnit){
                e.cancel = true; 
                this.warningMessage = 'You are not authorized to delete this Capability code.';
                angular.element('#warningMess').modal('show');
            }else{
                let defer = $.Deferred();
                this.deleteRow(e.data, defer);
                e.cancel = defer.promise();
            }
        }
        gridConfig['onRowPrepared'] = (e) => {
            $log.info('onRowPrepared', e);
        }  
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            e.data.businessUnit = this.userData.businessUnit;
            e.component.columnOption("statusCode", "allowEditing", true);
        }
        gridConfig['onRowUpdating'] = (e) => {
            $log.info('onRowUpdating', e);
            if(e.newData.statusDesc == ""){
                this.warningMessage = 'Description cannot be left blank.';
                angular.element('#warningMess').modal('show'); 
                e.cancel = true;    
            }   
        }
        gridConfig['onRowInserting'] = (e) => {
            $log.info('onRowInserting', e);
            if (e.data.statusCode || e.data.statusCode === "" && e.data.statusCode !== ""){
                e.data.statusCode = angular.uppercase(e.data.statusCode);
            }
            if (e.data.statusDesc || e.data.statusDesc === "" && e.data.statusDesc !== ""){
                e.data.statusDesc = angular.uppercase(e.data.statusDesc);
            }
            if(e.data.statusCode && e.data.statusDesc){
                let defer = $.Deferred();
                this.insertRowData = e;
                this.insertRow(e.data, defer, e);
                e.cancel = defer.promise();
            }else{
                if(!e.data.statusCode){
                    this.warningMessage = 'Capability code cannot be left blank.';
                }else{
                    this.warningMessage = 'Description cannot be left blank.';                    
                }                
                angular.element('#warningMess').modal('show'); 
                e.cancel = true;
            }
        }

        gridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            var dataGrid = getGridInstance(this.gridContainer);
            var selectedRows = dataGrid.getSelectedRowsData();
            let selectedRow = selectedRows[0];
            let selectedRowIndex = this.capabilityListGridData.indexOf(selectedRow);
            if(selectedRowIndex != -1){
                this.capabilityListGridData.splice(selectedRowIndex + 1, 0, e.data);    //Insert row into the grid after the selected row.  
                this.capabilityListGridData.splice(this.capabilityListGridData.length-1, 1) //Delete the last inserted row which is inserted by grid by default.
            }
        }
        return gridConfig;   
    }

    loadCapabilityList(){
        let params = {
            loginId : this.userData.loginId,
            businessUnit : this.userData.businessUnit,
            allowQueryLbuCodeMaint : this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint
        }
        this.capabilityCodeService.getCapabilities(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });      
                    // this.warningMessage = "";
                    // angular.element('#warningMess').modal('show');              
                }
                this.capabilityListGridData = data.capabilityCodes;
        });
    }

    saveRow(row){
        let params = {
            code : row.statusCode,
            description : row.statusDesc,
            isDescriptionChanged : true, 
            businessUnit : row.businessUnit
        }
        this.capabilityCodeService.updateCapability(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {      
                    this.warningMessage = data.message;
                    angular.element('#warningMess').modal('show'); 
                } else {
                    this.loadCapabilityList();
                }
        });
    }

    deleteRow(row, defer){
        let params = {
            code : row.statusCode,
            description : row.statusDesc,
            doDeleteCode : true, 
            businessUnit : this.userData.businessUnit
        }
        this.capabilityCodeService.deleteCapability(params).then(data => {
                $log.info('Received: ', data);
                if (data.message) {  
                    this.warningMessage = data.message;
                    // angular.element('#warningMess').modal('show');
                    defer.reject(this.warningMessage);  
                }else{
                    defer.resolve();
                }
        });;
    }

    insertRow(row, defer, e){
        let params = {
            code : row.statusCode,
            description : row.statusDesc,
            businessUnit : this.userData.businessUnit
        }
        this.capabilityCodeService.createCapability(params).then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    if(data.message == "INACTIVE_CAPABILITY_CODE_ACCESSED"){                        
                        $log.info('inactive code message');
                        angular.element('#confirmMess').modal('show');
                        defer.reject("Attempting to Reactivate");
                        e.cancel=true;                        
                    }
                    else{
                        this.warningMessage = data.message;
                        defer.reject(this.warningMessage);  
                    }
                }else{
                    defer.resolve();
                    this.loadCapabilityList();
                }
        });
    }

    reactivate(){
        $log.info('reactivating Ccode');
        let params = {
            code : this.insertRowData.data.statusCode,
            description : this.insertRowData.data.statusDesc,
            loginId : this.userData.loginId,
            businessUnit : this.userData.businessUnit
        }        
        this.capabilityCodeService.reactivateCapability(params).then(data =>{            
            this.insertRowData.data.statusDesc = data.srpCodeStatus.statusDesc;
            $log.info('Received: ', data);
            this.capabilityListGridData.splice(this.capabilityListGridData.length-1, 0, this.insertRowData.data);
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

    getCapabilityCodeGridColumns(lang) {
        let columns = [
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'statusCode',
                caption: lang.CAPABILITY_CODE
            }, 
            {
                alignment: 'center',
                dataField: 'statusDesc',
                caption: lang.DESCRIPTION
            }, 
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'dateRevised',
                caption: lang.DATE_REVISED
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY,
                cellTemplate: (container, options) => {
                    if(options.data.revisedBy) {
                        container.append(`${options.data.revisedBy} `);
                        container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownRevisedBy(${options.rowIndex})"></i>`)(this.$scope));
                    }
                }
            },
        ];
        return columns;
    }

}

export default CapabilityCodeController;
