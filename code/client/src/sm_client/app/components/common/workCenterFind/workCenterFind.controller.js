// LINT_TAG 6A45C9FFED9622755A16945F282C0A8C9A1A282FDAE2BAFB7E292AD9C851D72
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';

var parentScope = {};

class WorkCenterFindController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'workCenterFind';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.scope = $scope;
        this.workCenterListGridContainer = 'workCenterListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#workCenterQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#workCenterQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#workCenterQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#workCenterQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.workCenterListGridConfig = this.getWorkCenterListGridConfig();
        this.workCenterListGridData = [];
        this.findForm = {};
        this.findForm.certified = 'F';
        this.findForm.mfgOnly = 'F';
        this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findWorkCenter() {
        if (this.findForm.workCenter) {
            this.dataService.addMRUEntry('workCenterMRU', this.findForm.workCenter);
        }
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
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.workCenterRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.workCenterGridClickOK();
                    }, 0);
                }
            }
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
        parentScope.workCenterFindFormGridClickOK(this.workCenterRowData);
        angular.element('#workCenterQuery').modal('hide');
    }

    workCenterGridClickCancel() {
        this.clearFields();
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

export default WorkCenterFindController;