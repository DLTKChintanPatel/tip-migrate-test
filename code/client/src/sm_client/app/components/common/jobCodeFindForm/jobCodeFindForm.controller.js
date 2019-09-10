// LINT_TAG DF0F5A781BBEC2016DA5567A47D825E5F9922AF84F84AAB034A575F7705F534B
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getGridInstance } from '../../grid/grid.controller';

class JobCodeFindFormController {
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'jobCodeFindForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.jobCodeListGridContainer = 'jobCodeListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        this.jobCodeListGridConfig = this.getJobCodeListGridConfig();
        this.jobCodeListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findJobCodeCodes() {
        angular.element('#fndDeptListTab').trigger('click');
        this.jobCodeListGridData = [];
        let params = {
            "jobCode":      this.findForm.jobCodeNumber ? this.findForm.jobCodeNumber : null,
            "businessUnit": this.userData.businessUnit,
            "jobCodeDesc":  this.findForm.jobCodeDesc ? this.findForm.jobCodeDesc : null
        };

        this.dataService.getTmJobCodeList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#jobCodeQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            } else {
                this.jobCodeListGridData = data.data.jobCodeList;
                this.isOKDisabled = (!this.jobCodeListGridData || (this.jobCodeListGridData.length == 0));
            }
        });
    }

    getJobCodeListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getJobCodeListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.jobCodeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.jobCodeRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.jobCodeRowData = e.data;
        };
        return gridConfig;
    }

    getJobCodeListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'jobCode',
                "caption":   lang.JOB_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'jobCodeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
        ];
        return columns;
    }

    clickJobCodeOkFunction() {
        let dataGrid = getGridInstance(this.jobCodeListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.jobCodeFindFormGridClickOK(selectedRows);
    }

    jobCodeGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.jobCodeRowData = {};
    }
}

export function openJobCodeFindForm(pageScope) {
    angular.element('#jobCodeQuery').trigger('click');
    parentScope = pageScope;
    openTab(event, 'findJobCodeQuery');
}

export default JobCodeFindFormController;