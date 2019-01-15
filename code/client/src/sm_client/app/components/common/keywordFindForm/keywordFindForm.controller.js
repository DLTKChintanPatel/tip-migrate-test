// LINT_TAG 916CBA5433BB59E024EAB2D077E32930E4DC3625495552128C031EB96AA7CA90
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};


class keywordFindFormController {
	constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'keywordFindForm';
        this.dataService = dataService
        this.scope = $scope;
        this.keywordListGridContainer = 'keywordListGridContainer'
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        this.keywordListGridConfig = this.getkeywordListGridConfig();
        this.keywordListGridData = [];
        this.findForm ={}
        this.isOKDisabled = false
    }

    isNullOrEmpty(field) {
        if(field == '' || field == null || field == 0){
            return true
        }
        return false
    }

    findDMCategoryCodes(){
        angular.element('#fndDeptListTab').trigger('click');
        this.keywordListGridData = [];
        let params ={
            dmCategory: this.findForm.keyword ? this.findForm.keyword : null,
            rstatus: "A"
        }

        this.dataService.getKeywordList(params).then(data =>{
            if(data.message){
                this.warningMessage = data.data.message;
                angular.element('#dmCategoryQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            }
            else{
                this.keywordListGridData = data.data.gKeywordList;
                this.isOKDisabled = (!this.keywordListGridData || (this.keywordListGridData.length == 0));
            }
        });
    }

    getkeywordListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getDMCategoryListGridColumns(this.vari[0]);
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
            var dataGrid = getGridInstance(this.dmCategoryListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.dmCategoryRowData = e.component.getSelectedRowsData(0)[0];
            }
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.dmCategoryRowData = e.data;
        }
        return gridConfig;
    }

    getDMCategoryListGridColumns(lang){
        let columns = [{
            alignment: 'center',
            dataField: 'keyword',
            caption: lang.KEYWORD_CODE
        },
        
        {
            alignment: 'center',
            dataField: 'appliesToDmViewer',
            caption: lang.ALLOW_KEYWOTD_TO_BE_AVAILABLE_ON_THE_DM_VIEWER_QUERY_DROPDOWN_SELECTIONS
        },
        {
            alignment: 'center',
            dataField: 'appliesToDm',
            caption: lang.APPLIES_TO_DM
        },
        {
            alignment: 'center',
            dataField: 'businessUnit',
            caption: lang.BUSINESS_UNIT
        }
    ]
    return columns;
    }

    clickKeywordOkFunction(){
        let dataGrid = getGridInstance(this.dmCategoryListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.keywordFindFormGridClickOK(selectedRows)
    }

    dmCategoryGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm ={}
        this.dmCategoryRowData = {}
    }

}

export function openkeywordFindForm(pageScope, type){
    angular.element('#keywordQueryDm').trigger('click');
    parentScope = pageScope;
    openTab(event, 'findKeywordQuery');
}

export default keywordFindFormController;