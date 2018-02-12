'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var moduleType = "";

class LocationFindFormController{
	constructor($stateParams, $state, $q, $scope, dataService){
        this.name = 'locationFindForm';
        this.dataService = dataService
        this.scope = $scope;
        this.locationListGridContainer = 'locationListGridContainer'
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }
    
    initialize(){
        this.locationListGridConfig = this.getLocationListGridConfig();
        this.locationListGridData = [];
        this.findForm ={}
        this.isOKDisabled = false
    }

    isNullOrEmpty(field){
        if(field == '' || field == null || field == 0){
            return true
        }
        return false
    }

    findLocationCodes(){
        openTab(event, 'findLocationQueryResult')
        this.locationListGridData = [];
        let params ={
            locationCode: this.findForm.locationCode,
            description: this.findForm.description,
            moduleType: moduleType,
            businessUnit: this.userData.businessUnit,
        }
        this.dataService.getLocationList(params).then(data =>{
            if(data.data.message){
                this.warningMessage = data.data.message;
                angular.element('#locationQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            }
            else{
                this.locationListGridData = data.data.locationCodesList;
                if(!this.locationListGridData || !(this.locationListGridData.length > 0) ){
                    this.isOKDisabled = true
                }
            }
        });
    }

    getLocationListGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getLocationListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results'
        }
        gridConfig['height'] = 320
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);  
            var dataGrid = getGridInstance(this.locationListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.locationRowData = e.component.getSelectedRowsData(0)[0];
            }     
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.locationRowData = e.data;
        }
        return gridConfig; 
    }

    getLocationListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'locationCode',
                caption: 'Location Code'
            }, 
            {
                alignment: 'center',
                dataField: 'locationDesc',
                caption: 'Description'
            }, 
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: 'Business Unit'
            }
            
        ];
        return columns;
    }

    clickLocationOkFunction(){
        let dataGrid = getGridInstance(this.locationListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.locationFindFormGridClickOK(selectedRows)
        
    }

    locationGridClickCancel(){
        this.clearFields();
    }

    clearFields(){
        this.findForm ={}
        this.locationRowData = {}
    }

}

export function openLocationFindForm(pageScope, type){
    
    openTab(event, 'findLocationQuery')
    parentScope = pageScope;
    moduleType = type;
    
}

export default LocationFindFormController;