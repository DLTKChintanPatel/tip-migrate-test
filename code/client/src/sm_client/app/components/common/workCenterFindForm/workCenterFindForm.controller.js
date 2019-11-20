// LINT_TAG D31119DF09435076EE31A195F892DDA156A22B2865CC4F0A7D9779DE42A12AAF
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';

//this is not working currently, an exact copy was made for work center so use the other one currenly

var parentScope = {};

class WorkCenterFindFormController {
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'workCenterFindForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.workCenterListGridContainer = 'workCenterListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        this.workCenterListGridConfig = this.getWorkCenterListGridConfig();
        this.workCenterListGridData = [];
        this.findForm = {};
        this.findForm.certified = 'F';
        this.findForm.mfgOnly = 'F';
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findWorkCenter() {
        angular.element('#workCenterListTab').trigger('click');

        this.workCenterListGridData = [];
        let params = {
            "workCenter":   this.findForm.workCenter,
            "description":  this.findForm.description,
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.findWorkCenterList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.workCenterListGridData = data.data.workCenterList;
            }
        });
    }

    getWorkCenterListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getWorkCenterListGridColumns(this.vari[0]);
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
            var dataGrid = getGridInstance(this.workCenterListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.workCenterRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.workCenterRowData = e.data;
        };
        return gridConfig;
    }

    getWorkCenterListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER,
            },
            {
                "alignment": 'center',
                "dataField": 'wcDesc',
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },

        ];

        return this.columns;
    }

    workCenterGridClickOK() {
        angular.element('#workCenterQuery').modal('hide');
        parentScope.workCenterFindFormGridClickOK(this.workCenterRowData);
    }

    workCenterGridClickCancel() {
        this.clearFields();
        if (parentScope.workCenterFindFormClickCancel) {
            parentScope.workCenterFindFormClickCancel();
        }
    }

    clearFields() {
        this.findForm = {};
        this.workCenterRowData = {};
    }
}

export function openWorkCenterFindForm(pageScope) {
    angular.element('#workCenterQuery').modal('show');
    angular.element('#workCenterQueryTab').trigger('click');
    parentScope = pageScope;
}

export default WorkCenterFindFormController;