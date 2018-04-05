'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';

var parentScope = {};

class MemoTextFindFormController{
	constructor($stateParams, $state, $q, $scope, dataService){
        this.name = 'memoTextFindForm';
        this.dataService = dataService
        this.memoTextListGridContainer = 'memoTextListGridContainer'
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();

        var self = this;

        this.memoElement = {
            "id": "tamemo",
            "isReadOnly": false,
            "dataSource": self,
            "bindValue": "memoTextTextArea"
        }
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
        this.memoTextListGridData = [];
        let params ={
            description:this.findForm.description,
            businessUnit: this.userData.businessUnit
        }
        //memo text related to module AM
        if(parentScope.name == 'auditIdentification'){
            this.dataService.findMemoTextListAM(params).then(data =>{
                if(data.data.message){
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                }
                else{
                    this.memoTextListGridData = data.data.objectiveComments;
                    angular.element('#mtffresult').trigger('click');
                }
            });
        }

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
                if(this.memoTextRowData){
                    this.getMemoText();
                }  
            }   
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.memoTextRowData = e.data;
            this.getMemoText();
        }
        return gridConfig; 
    }

    getMemoText(){
        //Memo Text related to module AM
        if(parentScope.name == 'auditIdentification'){
            let params ={
                moduleType: "AM",
                rStatus: "A",
                mtsn: this.memoTextRowData.objCommentMtsn,
                businessUnit: this.memoTextRowData.businessUnit
            }
            this.dataService.getMemoText(params).then(data =>{
                if(data.data.message){
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                }
                else{
                    this.memoTextTextArea = data.data.text;
                }
            });
        }
    }

    getMemoTextListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'shortDesc',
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
        parentScope.memoTextFindFormGridClickOK(this.memoTextTextArea);  
    }

    memoTextGridClickCancel(){
        this.clearFields();
    }

    clearFields(){
        this.findForm ={}
        this.memoTextRowData = {}
    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show")
        openZoomMemoForm(this);
    }
}

export function openMemoTextFindForm(pageScope){
    angular.element('#mtffquery').trigger('click');
    parentScope = pageScope;
}

export default MemoTextFindFormController;