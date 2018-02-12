'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};


class ProgramFindFormController{
	constructor($stateParams, $state, $q, $scope, dataService){
        this.name = 'programFindForm';
        this.dataService = dataService
        this.scope = $scope;
        this.programListGridContainer = 'programListGridContainer'
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }
    
    initialize(){
        this.programListGridConfig = this.getProgramListGridConfig();
        this.programListGridData = [];
        this.findForm ={}
        this.isOKDisabled = false
    }

    isNullOrEmpty(field){
        if(field == '' || field == null || field == 0){
            return true
        }
        return false
    }

    findProgramCodes(){
        openTab(event, 'findProgramQueryResult')
        this.programListGridData = [];
        let params ={
            programCode: this.findForm.programCode,
            description: this.findForm.description,
            businessUnit: this.userData.businessUnit,
            appliesToFracas: this.findForm.fracas,
        }
        this.dataService.getProgramList(params).then(data =>{
            if(data.data.message){
                this.warningMessage = data.data.message;
                angular.element('#programQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            }
            else{
                this.programListGridData = data.data.programCodes;
                if(!this.programListGridData || !(this.programListGridData.length > 0) ){
                    this.isOKDisabled = true
                }
            }
        });
    }

    getProgramListGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getProgramListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results'
        }
        gridConfig['height'] = 320
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);  
            var dataGrid = getGridInstance(this.programListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.programRowData = e.component.getSelectedRowsData(0)[0];
            }     
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.programRowData = e.data;
        }
        return gridConfig; 
    }

    getProgramListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'programCode',
                caption: 'Program Code'
            }, 
            {
                alignment: 'center',
                dataField: 'programDesc',
                caption: 'Description'
            }, 
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: 'Business Unit'
            },
            {
                alignment: 'center',
                dataField: 'appliesToFracas',
                caption: 'Applies To FRACAS'
            },
            
        ];
        return columns;
    }

    clickProgramOkFunction(){
        let dataGrid = getGridInstance(this.programListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.programFindFormGridClickOK(selectedRows)
        
    }

    programGridClickCancel(){
        this.clearFields();
    }

    clearFields(){
        this.findForm ={}
        this.programRowData = {}
    }

}

export function openProgramFindForm(pageScope, type){
    
    openTab(event, 'findProgramQuery')
    parentScope = pageScope;
    
}

export default ProgramFindFormController;