// LINT_TAG D0FAE4DE054193E2E2A1368500F171E26427522C000AE1937E23429BF7DA6F73
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../grid/grid.controller';
var parentScope = {};
var multiSelect = false;
var lookupParams = {};

class WorkOrderOperationStepsFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'workOrderOperationStepsFindForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.workOrderOperationStepsListGridContainer = 'workOrderOperationStepsListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#workOrderOperationStepsQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#workOrderOperationStepsQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#workOrderOperationStepsQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#workOrderOperationStepsQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.workOrderOperationStepsListGridConfig = this.getWorkOrderOperationStepsListGridConfig();
        this.workOrderOperationStepsListGridData = [];
        this.findForm = {};
        lookupParams = {};
    }

    findWorkOrderOperationStepsList() {
        angular.element('#workOrderOperationStepsResult').trigger('click');
        this.workOrderOperationStepsListGridData = [];
        let params = {
            "workOrder":     lookupParams.workOrder,
            "operationCode": this.findForm.operationCode,
            "operationDesc": this.findForm.operationDesc,
            "businessUnit":  this.userData.businessUnit,
            "appliesToSn":   'T'
        };

        this.dataService.findWorkOrderOperationStepsList(params).then(data =>{
            if (data.data.message) {
                parentScope.warningMessage = data.data.message;
                angular.element('#warningMessage').modal('show');
            } else {
                this.workOrderOperationStepsListGridData = data.data.operationCodeList;
            }
        });
    }

    getWorkOrderOperationStepsListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getWorkOrderOperationStepsListGridColumns(this.vari[0]);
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
            if (multiSelect) {
                getGridInstance(this.workOrderOperationStepsListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.workOrderOperationStepsListGridContainer).option('selection.mode', 'single');
            }
            var dataGrid = getGridInstance(this.workOrderOperationStepsListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.timeout(() => {
                    this.workOrderOperationStepsGridClickOK();
                }, 0);
            }
        };
        return gridConfig;
    }

    getWorkOrderOperationStepsListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER,
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_STEP_ORDER,
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'operationDesc',
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            }
        ];

        return columns;
    }

    workOrderOperationStepsGridClickOK() {
        let dataGrid = getGridInstance(this.workOrderOperationStepsListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.workOrderOperationStepsFindFormGridClickOK(selectedRows);
    }

    workOrderOperationStepsGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
    }
}

export function openWorkOrderOperationStepsFindForm(pageScope, selectionModeMultiple, params) {
    angular.element('#workOrderOperationCodeQuery').trigger('click');
    parentScope = pageScope;
    lookupParams = params;

    if (selectionModeMultiple) {
        multiSelect = selectionModeMultiple;
    } else {
        multiSelect = false;
    }
}

export default WorkOrderOperationStepsFindFormController;