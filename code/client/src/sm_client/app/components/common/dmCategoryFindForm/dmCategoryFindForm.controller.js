// LINT_TAG 5E11DDCF8C5C98E52F85A9232E8416342B27A0AB21F5F4BC1DB332355F519CA6
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};


class DMCategoryFindFormController {
	constructor($stateParams, $state, $q, $scope, dataService){
        this.name = 'dmCategoryFindForm';
        this.dataService = dataService
        this.scope = $scope;
        this.dmCategoryListGridContainer = 'dmCategoryListGridContainer'
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize(){
        this.dmCategoryListGridConfig = this.getdmCategoryListGridConfig();
        this.dmCategoryListGridData = [];
        this.findForm ={}
        this.isOKDisabled = false
    }

    isNullOrEmpty(field){
        if(field == '' || field == null || field == 0){
            return true
        }
        return false
    }

    findDMCategoryCodes(){
        angular.element('#fndDeptListTab').trigger('click');
        this.dmCategoryListGridData = [];
        let params = {
            dmCategory: this.findForm.dmCategory ? this.findForm.dmCategory : null,
            businessUnit: this.userData.businessUnit,
            dmCategoryDesc: this.findForm.dmCategoryName ? this.findForm.dmCategoryName : null,
            rstatus: "A"
        }
        
        this.dataService.getDmCategoryList(params).then(data =>{
            if(data.message){
                this.warningMessage = data.data.message;
                angular.element('#dmCategoryQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            }
            else{
                this.dmCategoryListGridData = data.data.dmCategoryList;
                openTab(event, 'findDMCategoryQueryResult');
                this.isOKDisabled = (!this.dmCategoryListGridData || (this.dmCategoryListGridData.length == 0));
            }
        });
    }

    getdmCategoryListGridConfig() {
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
        let columns = [
            {            
                alignment: 'center',
                dataField: 'dmCategory',
                caption: lang.DM_CATEGORY_CODE
            },
            {            
                alignment: 'center',
                dataField: 'dmCategoryDesc',
                caption: lang.DESCRIPTION
            },
            {            
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
            
        ]
        return columns;
    }

    clickDMCategoryOkFunction(){
        let dataGrid = getGridInstance(this.dmCategoryListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.dmCategoryFindFormGridClickOK(selectedRows)

    }

    dmCategoryGridClickCancel(){
        this.clearFields();
    }

    clearFields() {
        this.findForm ={}
        this.dmCategoryRowData = {}
    }

}

export function openDMCategoryFindForm(pageScope, type){
    angular.element('#dmCategoryQuery').trigger('click');
    parentScope = pageScope;
    openTab(event, 'findDMCategoryQuery');
}

export default DMCategoryFindFormController;