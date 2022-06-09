// LINT_TAG 3F8ECF0C021AD01A047AA442CDB49DC0C7B30E53C48362D12A1793009804A804
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../grid/grid.controller';

class JobCodeFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'jobCodeFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.scope = $scope;
        this.jobCodeListGridContainer = 'jobCodeListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#jobCodeQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#jobCodeQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#jobCodeQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#jobCodeQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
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
        angular.element('#findJobCodeListTab').trigger('click');
        this.jobCodeListGridData = [];
        let params = {
            "jobCode":      this.findForm.jobCode ? this.findForm.jobCode : null,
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
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.jobCodeRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickJobCodeOkFunction();
                    }, 0);
                }
            }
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
        angular.element('#jobCodeQuery').modal('hide');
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