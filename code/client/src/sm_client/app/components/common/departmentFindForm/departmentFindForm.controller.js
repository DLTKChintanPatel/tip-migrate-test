'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};

//TODO Not used as of 4/6/2018, remove this all if still not used in a year.

class DepartmentFindFormController{
	constructor($stateParams, $state, $q, $scope, dataService){
        this.name = 'departmentFindForm';
        this.dataService = dataService
        this.scope = $scope;
        this.departmentListGridContainer = 'departmentListGridContainer'
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize(){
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

    findDepartmentCodes(){
        angular.element('#fndContResult').trigger('click');
        this.departmentListGridData = [];
        let params ={
            deptNumber: this.findForm.departmentNumber ? this.findForm.departmentNumber : null,
            businessUnit: this.userData.businessUnit,
            deptCode: this.findForm.department ? this.findForm.department : null,
            deptName: this.findForm.departmentName ? this.findForm.departmentName : null
        }
        
        this.dataService.getDepartmentList(params).then(data =>{
            if(data.data.message){
                this.warningMessage = data.data.message;
                angular.element('#departmentQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            }
            else{
                this.departmentListGridData = data.data.departmentList;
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

    getDepartmentListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'deptCode',
                caption: lang.DEPARTMENT_CODE
            },
            {
                alignment: 'center',
                dataField: 'deptNumber',
                caption: lang.DEPARTMENT_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'deptName',
                caption: lang.DEPARTMENT_NAME
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
        ];
        return columns;
    }

    clickDepartmentOkFunction(){
        let dataGrid = getGridInstance(this.departmentListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.departmentFindFormGridClickOK(selectedRows)

    }

    departmentGridClickCancel(){
        this.clearFields();
    }

    clearFields(){
        this.findForm ={}
        this.departmentRowData = {}
    }

}

export function openDepartmentFindForm(pageScope, type){
    angular.element('#fndContQuery').trigger('click');
    parentScope = pageScope;
    openTab(event, 'findDepartmentQuery');
}

export default DepartmentFindFormController;