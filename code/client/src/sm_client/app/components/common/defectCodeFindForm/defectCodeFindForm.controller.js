'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var moduleType = "";

//possible module types (NC, SPR, IP, CH, SN)

class DefectCodeFindFormController{
	constructor($stateParams, $state, $q, $scope, dataService){
        this.name = 'defectCodeFindForm';
        this.dataService = dataService
        this.defectCodeListGridContainer = 'defectCodeListGridContainer'
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }
    
    initialize(){
        this.defectCodeListGridConfig = this.getDefectCodeListGridConfig();
        this.defectCodeListGridData = [];
        this.findForm = {};
        this.findForm.routingReleased = true;
        

    }

    isNullOrEmpty(field){
        if(field == '' || field == null || field == 0){
            return true
        }
        return false
    }

    findDefectCode(){
        angular.element('#defectCodeListTab').trigger('click');

        this.defectCodeListGridData = [];
        let params ={
            moduleType: moduleType,
            defectCode: this.findForm.defectCode,
            defLongDesc: this.findForm.description,
            // appliesToFracas: this.findForm.appliesToFracas,
            // excludeFromDpm: this.findForm.defectFromCalculations,
            // forceFailChain: this.findForm.failureTrainTransaction,
            // forceNcCreation: this.findForm.forceNcCreation,
            // useForExcessiveRework: this.findForm.excessiveRework,
            // useForExcessiveDelidding: this.findForm.excessiveDelidding,
            // forceCompDetails: this.findForm.partForDefects,
            // componentDefect: this.findForm.COMPONENT,
            // assembly: this.findForm.ASSEMBLY,
            // operErrorDefect: this.findForm.OPERATOR,
            businessUnit: this.userData.businessUnit
        }

        if(this.findForm.appliesToFracas != undefined){
            if(this.findForm.appliesToFracas == true){
                params.appliesToFracas = "T";
            }else{
                params.appliesToFracas = "F";
            }
        }
        if(this.findForm.defectFromCalculations != undefined){
            if(this.findForm.defectFromCalculations == true){
                params.excludeFromDpm = "T";
            }else{
                params.excludeFromDpm = "F";
            }
        }
        if(this.findForm.failureTrainTransaction != undefined){
            if(this.findForm.failureTrainTransaction == true){
                params.forceFailChain = "T";
            }else{
                params.forceFailChain = "F";
            }
        }
        if(this.findForm.forceNcCreation != undefined){
            if(this.findForm.forceNcCreation == true){
                params.forceNcCreation = "T";
            }else{
                params.forceNcCreation = "F";
            }
        }
        if(this.findForm.excessiveRework != undefined){
            if(this.findForm.excessiveRework == true){
                params.useForExcessiveRework = "T";
            }else{
                params.useForExcessiveRework = "F";
            }
        }
        if(this.findForm.excessiveDelidding != undefined){
            if(this.findForm.excessiveDelidding == true){
                params.useForExcessiveDelidding = "T";
            }else{
                params.useForExcessiveDelidding = "F";
            }
        }
        if(this.findForm.partForDefects != undefined){
            if(this.findForm.partForDefects == true){
                params.forceCompDetails = "T";
            }else{
                params.forceCompDetails = "F";
            }
        }
        if(this.findForm.component != undefined){
            if(this.findForm.component == true){
                params.componentDefect = "T";
            }else{
                params.componentDefect = "F";
            }
        }
        if(this.findForm.assembly != undefined){
            if(this.findForm.assembly == true){
                params.assembly = "T";
            }else{
                params.assembly = "F";
            }
        }
        if(this.findForm.operator != undefined){
            if(this.findForm.operator == true){
                params.operErrorDefect = "T";
            }else{
                params.operErrorDefect = "F";
            }
        }

        this.dataService.findDefectCodeList(params).then(data =>{
            if(data.data.message){
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            }
            else{
                this.defectCodeListGridData = data.data.defectCodeList;
            }
        });
    }

    getDefectCodeListGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getDefectCodeListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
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

    getDefectCodeListGridColumns(lang){
        this.columns = [
            {
                alignment: 'center',
                dataField: 'defectCode',
                caption: lang.DEFECT_CODE,
            },
            {
                alignment: 'center',
                dataField: 'defLongDesc',
                caption: lang.DESCRIPTION,
            },
            {
                alignment: 'center',
                dataField: 'appliesToNc',
                caption: lang.APPLIES_TO_NC,
            },
            {
                alignment: 'center',
                dataField: 'appliesToFracas',
                caption: lang.APPLIES_TO_FRACAS,
            },
            {
                alignment: 'center',
                dataField: 'excludeFromDpm',
                caption: lang.EXCLUDE_THIS_DEFECT_FROM_CALCULATIONS,
            },
            {
                alignment: 'center',
                dataField: 'appliesToSpr',
                caption: lang.APPLIES_TO_SPR,
            },
            {
                alignment: 'center',
                dataField: 'appliesToIp',
                caption: lang.APPLIES_TO_IP,
            },
            {
                alignment: 'center',
                dataField: 'appliesToCh',
                caption: lang.APPLIES_TO_CH,
            },
            {
                alignment: 'center',
                dataField: 'appliesToSn',
                caption: lang.APPLIES_TO_SN,
            },
            {
                alignment: 'center',
                dataField: 'forceFailChain',
                caption: lang.FORCE_CREATION_OF_FAILURE_CHAIN_TRANSACTION,
            },
            {
                alignment: 'center',
                dataField: 'forceNcCreation',
                caption: lang.FORCE_NC_CREATION,
            },
            {
                alignment: 'center',
                dataField: 'componentDefect',
                caption: lang.COMPONENT,
            },
            {
                alignment: 'center',
                dataField: 'assembly',
                caption: lang.ASSEMBLY,
            },
            {
                alignment: 'center',
                dataField: 'operErrorDefect',
                caption: lang.OPERATOR,
            },
            {
                alignment: 'center',
                dataField: 'useForExcessiveRework',
                caption: lang.DEFECT_TOWARDS_EXCESSIVE_REWORK,
            },
            {
                alignment: 'center',
                dataField: 'useForExcessiveDelidding',
                caption: lang.DEFECT_TOWARDS_EXCESSIVE_DELIDDING,
            },
            {
                alignment: 'center',
                dataField: 'forceCompDetails',
                caption: lang.FORCE_ENTRY_OF_COMPONENT_PARTS_FOR_DEFECTS,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
            },
           
        ]

        return this.columns;
    }

    defectCodeGridClickOK(){
        parentScope.defectCodeFindFormGridClickOK(this.defectCodeRowData);
    }

    defectCodeGridClickCancel(){
        this.clearFields();
    }

    clearFields(){
        this.findForm ={}
        this.findForm.routingReleased = true;
        this.defectCodeRowData = {}
    }
}

export function openDefectCodeFindForm(pageScope, type){
    $log.info('openDefectQueryTab');
    angular.element('#defectCodeQueryTab').trigger('click');
    if(type == "NC"){
        angular.element('#findSnValues').hide();
    }else if (type == "SN"){
        angular.element('#findNcValues').hide();
    }else{
        angular.element('#findSnValues').hide();
        angular.element('#findNcValues').hide();
    }
    moduleType = type;
    parentScope = pageScope;
    
}

export default DefectCodeFindFormController;