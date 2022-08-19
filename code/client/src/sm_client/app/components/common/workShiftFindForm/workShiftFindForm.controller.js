// LINT_TAG F7BE872B9BF5501811A01940183045BD2F556941F3CE108E9C608982511D2362
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};

class WorkShiftFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'workShiftFindForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.workShiftFindFormGridContainer = 'workShiftFindFormGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#workShiftFind').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#workShiftFind').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#workShiftFind').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#workShiftFind').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.workShiftFindFormGridConfig = this.getWorkShiftFindFormGridConfig();
        this.workShiftFindFormGridData = [];
        this.findForm = {};
    }

    findWorkShiftList() {
        angular.element('#workShiftResult').trigger('click');
        this.workShiftFindFormGridData = [];
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "workShift":     this.findForm.workShift,
            "workShiftDesc": this.findForm.workShiftDesc
        };

        this.dataService.findWorkShiftList(params).then(data =>{
            if (data.data.message) {
                parentScope.warningMessage = data.data.message;
                angular.element('#warningMessage').modal('show');
            } else {
                this.workShiftFindFormGridData = data.data.workShiftList;
            }
        });
    }

    getWorkShiftFindFormGridConfig() {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.getWorkShiftGridColumns(this.vari[0]);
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
            var dataGrid = getGridInstance(this.workShiftFindFormGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.timeout(() => {
                    this.workShiftGridClickOK();
                }, 0);
            }
        };
        return gridConfig;
    }

    getWorkShiftGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'workShift',
                "caption":   lang.WORK_SHIFT,
            },
            {
                "alignment": 'center',
                "dataField": 'workShiftDesc',
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },
            {
                "alignment": 'center',
                "dataField": 'rstatus',
                "caption":   lang.ACTIVE,
            },
        ];

        return columns;
    }

    workShiftGridClickOK() {
        let dataGrid = getGridInstance(this.workShiftFindFormGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.workShiftFindFormGridClickOK(selectedRows);
    }

    workShiftGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
    }
}

export function openWorkShiftFindForm(pageScope) {
    angular.element('#workShiftQuery').trigger('click');
    parentScope = pageScope;
}

export default WorkShiftFindFormController;