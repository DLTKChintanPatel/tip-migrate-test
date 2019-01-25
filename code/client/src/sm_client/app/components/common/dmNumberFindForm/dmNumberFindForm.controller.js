// LINT_TAG 616C997DDB64440B387FF9AD5E30FF43544AA6FAC987E20ADB4384544DCFBF6B
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};

class openDmNumberFindFormController{
	constructor($stateParams, $state, $q, $scope, dataService){
        this.name = 'dmNumberFindForm';
        this.dataService = dataService
        this.nonconformanceListGridContainer = 'nonconformanceListGridContainer'
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }
    
    initialize() {
        this.nonconformanceListGridConfig = this.getNonconformanceListGridConfig();
        this.deptformanceListGridData = [];
        this.findForm = {};
        this.findForm.routingReleased = true;
    }

    isNullOrEmpty(field){
        if(field == '' || field == null || field == 0){
            return true
        }
        return false
    }

    findDepartment() {
        angular.element('#nonconformanceListTab').trigger('click');
        this.deptformanceListGridData = [];
        let params = {
            dmsn: this.findForm.dmsn ? this.findForm.dmsn: null,
            docTitle: this.findForm.docTitle ? this.findForm.docTitle : null,
            dmTypeCode: this.findForm.dmTypeCode ? this.findForm.dmTypeCode: null,
            dmCategory: this.findForm.dmCategory ? this.findForm.dmCategory : null,
            dmReferenceDoc: this.findForm.dmReferenceDoc ? this.findForm.dmReferenceDoc : null,
            factoryCode: this.findForm.factoryCode ? this.findForm.factoryCode : null,
            location: this.findForm.commodityCode ? this.findForm.commodityCode : null,
            businessUnit: this.userData.businessUnit,

        }

        this.dataService.getDmNumberVoidDocumentList(params).then(data =>{
            if(data.data.message){
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            }
            else{
                this.deptformanceListGridData = data.data.dmDocumentList;
            }
        });
    }

    getNonconformanceListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getNonconformanceListGridColumns(this.vari[0]);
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
            var dataGrid = getGridInstance(this.nonconformanceListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.nonconformanceRowData = e.component.getSelectedRowsData(0)[0];
            }     
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.nonconformanceRowData = e.data;
        }
        return gridConfig; 
    }

    getNonconformanceListGridColumns(lang){
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'dmsn',
                "caption":      lang.DM_NUMBER,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'docTitle',
                "caption":      lang.TITLE,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dmReferenceDoc',
                "caption":      lang.DOCUMENT,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'documentIdentifier',
                "caption":      lang.IDENTIFIER,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'docAuthor',
                "caption":      lang.AUTHOR,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'owner',
                "caption":      lang.OWNER,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dmTypeCode',
                "caption":      lang.DM_TYPE_CODE,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'ncProject',
                "caption":      lang.DEPARTMENT_NUMBER,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "cssClass":     'readonly'
            },
            
        ];
        return columns;
    }

    nonconformanceGridClickOK(){
        parentScope.dmNumberFindFormGridClickOK(this.nonconformanceRowData);
    }

    nonconformanceGridClickCancel(){
        this.clearFields();
    }

    clearFields(){
        this.findForm ={}
        this.findForm.routingReleased = true;
        this.nonconformanceRowData = {}
    }
}

export function openDmNumberFindForm(pageScope) {
    angular.element('#dmNumberQuery').trigger('click');
    parentScope = pageScope;
    openTab(event, 'findNonconformanceQuery');
}

export default openDmNumberFindFormController;