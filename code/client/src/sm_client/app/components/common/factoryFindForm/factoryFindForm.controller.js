'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};

class FactoryFindFormController{
	constructor($stateParams, $state, $q, $scope, dataService){
        this.name = 'factoryFindForm';
        this.dataService = dataService
        this.scope = $scope;
        this.factoryListGridContainer = 'factoryListGridContainer'
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }
    
    initialize(){
        this.factoryListGridConfig = this.getFactoryListGridConfig();
        this.factoryListGridData = [];
        this.findForm ={}
        this.isOKDisabled = false
    }

    isNullOrEmpty(field){
        if(field == '' || field == null || field == 0){
            return true
        }
        return false
    }

    findProcessCodes(){
        openTab(event, 'findFactoryQueryResult')
        this.factoryListGridData = [];
        let params ={
            description: this.findForm.description,
            factoryCode: this.findForm.factoryCode ? this.findForm.factoryCode.toUpperCase(): this.findForm.factoryCode,
        }
        this.dataService.getFactoryList(params).then(data =>{
            if(data.data.message){
                this.warningMessage = data.data.message;
                angular.element('#factoryQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            }
            else{
                this.factoryListGridData = data.data.factoryCodeList;
                if(!this.factoryListGridData || !(this.factoryListGridData.length > 0) ){
                    this.isOKDisabled = true
                }
            }
        });
    }

    getFactoryListGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getFactoryListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['selection'] = {
            mode: "multiple"
        }
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results'
        }
        gridConfig['height'] = 320
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);  
            var dataGrid = getGridInstance(this.factoryListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.factoryRowData = e.component.getSelectedRowsData(0)[0];
            }     
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.factoryRowData = e.data;
        }
        return gridConfig; 
    }

    getFactoryListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'commRefNum',
                caption: 'Factory Code'
            }, 
            {
                alignment: 'center',
                dataField: 'commDesc',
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

    clickFactoryOkFunction(){
        let dataGrid = getGridInstance(this.factoryListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.factoryFindFormGridClickOK(selectedRows)
        
    }

    factoryGridClickCancel(){
        this.clearFields();
    }

    clearFields(){
        this.findForm ={}
        this.factoryRowData = {}
    }

}

export function openFactoryFindForm(pageScope){
    
    openTab(event, 'findFactoryQuery')
    parentScope = pageScope;
    // console.log(parentScope.getMultiPartObjectFromThis(fieldName));
}

export default FactoryFindFormController;