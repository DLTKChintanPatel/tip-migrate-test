'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};

class MemoTextFindFormController{
	constructor($stateParams, $state, $q, $scope, dataService){
        this.name = 'memoTextFindForm';
        this.dataService = dataService
        this.memoTextListGridContainer = 'memoTextListGridContainer'
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }
    
    initialize(){
        this.memoTextListGridConfig = this.getMemoTextListGridConfig();
        this.memoTextListGridData = [];
        this.findForm ={}
    }

    isNullOrEmpty(field){
        if(field == '' || field == null || field == 0){
            return true
        }
        return false
    }

    findMemoText(){
        openTab(event, 'findMemoTextQueryResult')

        this.memoTextListGridData = [];
        let params ={
            description:this.findForm.description,
            businessUnit: this.userData.businessUnit
        }
        this.dataService.findMemoTextList(params).then(data =>{
            if(data.data.message){
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            }
            else{
                this.memoTextListGridData = data.data.memoTextList;
            }
        });
    }

    getMemoTextListGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getMemoTextListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results'
        }
        gridConfig['height'] = 320
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);  
            var dataGrid = getGridInstance(this.memoTextListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.memoTextRowData = e.component.getSelectedRowsData(0)[0];
            }     
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.memoTextRowData = e.data;
        }
        return gridConfig; 
    }

    getMemoTextListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'text',
                caption: lang.DESCRIPTION,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
            },
        ]

        return columns;
    }

    memoTextGridClickOK(){
        parentScope.memoTextFindFormGridClickOK(this.memoTextRowData.memoText);  
    }

    memoTextGridClickCancel(){
        this.clearFields();
    }

    clearFields(){
        this.findForm ={}
        this.memoTextRowData = {}
    }

    

}

export function openMemoTextFindForm(pageScope){
    openTab(event, 'findMemoTextQuery')
    parentScope = pageScope;
}

export default MemoTextFindFormController;