// LINT_TAG 1F84FB32102CB2505BE401A90CE1D240FABBB66493C2890AAA971062B945C2F3
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};

class CountryCodeFindFormController{
	constructor($stateParams, $state, $q, $scope, dataService){
        this.name = 'countryCodeFindForm';
        this.dataService = dataService
        this.countryCodeListGridContainer = 'countryCodeListGridContainer'
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }
    
    initialize(){
        this.countryCodeListGridConfig = this.getCountryCodeListGridConfig();
        this.countryCodeListGridData = [];
        this.findForm ={}
    }

    isNullOrEmpty(field){
        if(field == '' || field == null || field == 0){
            return true
        }
        return false
    }

    findCountryCodeList(){
        angular.element('#countryResult').trigger('click');
        this.countryCodeListGridData = [];
        let params ={
            countryCode:this.findForm.countryCode,
            countryName:this.findForm.countryName,
        }
        this.dataService.findCountryCodeList(params).then(data =>{
            if(data.data.message){
                parentScope.warningMessage = data.data.message;
                angular.element('#warningMessage').modal('show');
            }
            else{
                this.countryCodeListGridData = data.data.gCountryCodeList;
            }
        });
    }

    getCountryCodeListGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getCountryCodeListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results'
        }
        gridConfig['height'] = 320
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {   
            $log.info('onContentReady');
            superOnContentReady(e);  
            var dataGrid = getGridInstance(this.countryCodeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }     
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        }
        return gridConfig; 
    }

    getCountryCodeListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'countryCode',
                caption: lang.COUNTRY_CODE,
            },
            {
                alignment: 'center',
                dataField: 'countryName',
                caption: lang.COUNTRY_NAME,
            },
        ]

        return columns;
    }

    countryCodeGridClickOK(){
        let dataGrid = getGridInstance(this.countryCodeListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.countryCodeFindFormGridClickOK(selectedRows);  
    }

    countryCodeGridClickCancel(){
        this.clearFields();
    }

    clearFields(){
        this.findForm ={}
    }   

}

export function openCountryCodeFindForm(pageScope){
    angular.element('#countryQuery').trigger('click');
    parentScope = pageScope;
}

export default CountryCodeFindFormController;