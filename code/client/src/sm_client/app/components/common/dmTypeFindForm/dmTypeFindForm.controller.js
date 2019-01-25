// LINT_TAG 2C4A1BE3DE71F21F42AB81849C3A0BA64A72C678C452810AABE4117D2F1E1A02
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};


class DmTypeFindFormController{
	constructor($stateParams, $state, $q, $scope, dataService){
        this.name = 'dmTypeFindForm';
        this.dataService = dataService
        this.scope = $scope;
        this.departmentListGridContainer = 'departmentListGridContainer'
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        this.departmentListGridConfig = this.getDepartmentListGridConfig();
        this.departmentListGridData = [];
        this.findForm ={}
        this.isOKDisabled = false
    }

    isNullOrEmpty(field){
        if(field == '' || field == null || field == 0){
            return true
        }
        return false
    }

    findDmTypeCodes () {
        angular.element('#fndDeptListTab').trigger('click');
        this.departmentListGridData = [];
        let params = {
            dmTypeCode: this.findForm.dmTypeCode ? this.findForm.dmTypeCode : null,
            businessUnit: this.userData.businessUnit,
            typeDesc: this.findForm.typeDesc ? this.findForm.typeDesc : null
        }
        
        this.dataService.getDmTypeDocumentList(params).then(data =>{
            if(data.data.message){
                this.warningMessage = data.data.message;
                angular.element('#departmentQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            }
            else{
                this.departmentListGridData = data.data.dmTypeList;
                this.isOKDisabled = (!this.departmentListGridData || (this.departmentListGridData.length == 0));
            }
        });
    }

    getDepartmentListGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getDepartmentListGridColumns(this.vari[0]);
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
            var dataGrid = getGridInstance(this.departmentListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.departmentRowData = e.component.getSelectedRowsData(0)[0];
            }
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.departmentRowData = e.data;
        }
        return gridConfig;
    }

    getDepartmentListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'dmTypeCode',
                caption: lang.DEPARTMENT_CODE
            },
            {
                alignment: 'center',
                dataField: 'typeDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
        ];
        return columns;
    }

    clickDmTypeOkFunction(){
        let dataGrid = getGridInstance(this.departmentListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.dmTypeFindFormGridClickOK(selectedRows)
    }

    departmentGridClickCancel(){
        this.clearFields();
    }

    clearFields(){
        this.findForm ={}
        this.departmentRowData = {}
    }

}

export function openDmTypeFindForm(pageScope){
    angular.element('#dmTypeFormQuery').trigger('click');
    parentScope = pageScope;
    openTab(event, 'findDmTypeQuery');
}

export default DmTypeFindFormController;