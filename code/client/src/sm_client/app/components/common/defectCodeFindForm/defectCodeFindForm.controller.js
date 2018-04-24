'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var moduleType = "";

class DefectCodeFindFormController{
	constructor($stateParams, $state, $q, $scope, dataService){
        this.name = 'defectCodeFindForm';
        this.dataService = dataService
        this.scope = $scope;
        this.defectCodeListGridContainer = 'defectCodeListGridContainer'
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }
    
    initialize(){
        
        this.defectCodeListGridData = [];
        this.findForm ={}
        this.isOKDisabled = false
    }

    isNullOrEmpty(field){
        if(field == '' || field == null || field == 0){
            return true
        }
        return false
    }

    findDefectCodes(){
        angular.element('#defectCodeResult').trigger('click');
        this.defectCodeListGridData = [];
        this.defectCodeListGridConfig = this.getDefectCodeListGridConfig();
        let params ={
            defectCode: this.findForm.defectCode? this.findForm.skillLevel.toUpperCase(): "",
            defLongDesc: this.findForm.defLongDesc,

            businessUnit: this.userData.businessUnit,
        }
        this.dataService.getDefectCodesList(params).then(data =>{
            if(data.data.message){
                parentScope.warningMessage = data.data.message;
                angular.element('#defectCodeFindForm').modal('hide');
                angular.element('#warningMessage').modal('show');
            }
            else{
                if(data.data.gDefectCodes){
                    this.defectCodeListGridData = data.data.gDefectCodes;
                }
                else{
                    this.defectCodeListGridData = []
                }
                if(!this.defectCodeListGridData || !(this.defectCodeListGridData.length > 0) ){
                    this.isOKDisabled = true
                }
            }
        });
    }

    getDefectCodeListGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.defectCodeListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['selection'] = { mode: "multiple" };
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results'
        }
        gridConfig['height'] = 320
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);  
            var dataGrid = getGridInstance(this.defectCodeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.defectCodeRowData = e.component.getSelectedRowsData(0)[0];
            }     
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.defectCodeRowData = e.data;
        }
        return gridConfig; 
    }

    defectCodeListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'defectCode',
                caption: lang.DEFECT_CODE
            }, 
            {
                alignment: 'center',
                dataField: 'defLongDesc',
                caption: lang.DESCRIPTION
            }, 
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'appliesToAm',
                caption: lang.APPLIES_TO_AM,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToAm == 'T' || data.appliesToAm == true)? true: false;
                    return cellvalue;
                },
            },
            {
                alignment: 'center',
                dataField: 'appliesToIp',
                caption: lang.APPLIES_TO_IP,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToIp == 'T' || data.appliesToIp == true)? true: false;
                    return cellvalue;
                },
            },
            {
                alignment: 'center',
                dataField: 'appliesToRi',
                caption: lang.APPLIES_TO_RI,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToRi == 'T' || data.appliesToRi == true)? true: false;
                    return cellvalue;
                },
            },
            {
                alignment: 'center',
                dataField: 'appliesToNc',
                caption: lang.APPLIES_TO_NC,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToNc == 'T' || data.appliesToNc == true)? true: false;
                    return cellvalue;
                },
            },
            {
                alignment: 'center',
                dataField: 'appliesToCa',
                caption: lang.APPLIES_TO_CA,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToCa == 'T' || data.appliesToCa == true)? true: false;
                    return cellvalue;
                },
            },
            {
                alignment: 'center',
                dataField: 'appliesToGt',
                caption: lang.APPLIES_TO_GT,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToGt == 'T' || data.appliesToGt == true)? true: false;
                    return cellvalue;
                },
            },
            {
                alignment: 'center',
                dataField: 'appliesToSn',
                caption: lang.APPLIES_TO_SN,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToSn == 'T' || data.appliesToSn == true)? true: false;
                    return cellvalue;
                },
            },
            {
                alignment: 'center',
                dataField: 'trainingType',
                caption: lang.TRAINING_TYPE
            },
            {
                alignment: 'center',
                dataField: 'trainingTypeCode',
                caption: lang.TRAINING_TYPE_CODE
            },
            {
                alignment: 'center',
                dataField: 'skillClass',
                caption: lang.SKILL_CLASSIFICATION
            },
            
        ];
        return columns;
    }

    clickDefectCodeOkFunction(){
        let dataGrid = getGridInstance(this.defectCodeListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.defectCodeFindFormGridClickOK(selectedRows)
        
    }

    defectCodeGridClickCancel(){
        this.clearFields();
    }

    clearFields(){
        this.findForm ={}
        this.defectCodeRowData = {}
    }

}

export function openDefectCodeFindForm(pageScope, type){
    angular.element('#defectCodeFindForm').modal("show")
    parentScope = pageScope;
    moduleType = type;
    angular.element('#defectCodeQuery').trigger('click');
}

export default DefectCodeFindFormController;
