// LINT_TAG A347F816555AEFCD4B74845F817D14EF8A15E6F1A99FA37E1ADAF7E11FBF121C
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../grid/grid.controller';
var parentScope = {};
var self;

class StepOrderFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'stepOrderFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.stepOrderListGridContainer = 'stepOrderListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        self = this;
        this.initialize();
    }

    initialize() {
        let ids = [
            '#stepOrderQuery',
            '#stepOrderWarning',
        ];
        for (let id of ids) {
            $(id).find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
            $(id).find('.modal-dialog').draggable({ "handle": '.modal-header' });
            $(id).on('show.bs.modal', function () {
                $(this).find('.modal-body').css({
                    'max-height': '100%'
                });
            });
            $(id).on('shown.bs.modal', function () {
                $(document).off('focusin.modal');
            });
        }
        this.stepOrderListGridConfig = this.getStepOrderListGridConfig();
        this.stepOrderListGridData = [];
        this.findForm = {};
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findStepOrder(workOrder, operationCode, apliesToFilter, { fromWorkOrderHoldStep }) {
        this.stepOrderListGridData = [];
        let params = {
            "workOrder":             workOrder,
            "operationCode":         operationCode,
            "businessUnit":          this.userData.businessUnit,
            "fromWorkOrderHoldStep": fromWorkOrderHoldStep,
            ...apliesToFilter
        };

        this.dataService.findWorkOrderOperationStepsList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#stepOrderWarning').modal('show');
            } else {
                if (data.data.operationCodeList.length > 0) {
                    angular.element('#stepOrderQuery').modal('show');
                    this.stepOrderListGridData = data.data.operationCodeList;
                    this.stepOrderRowData = this.stepOrderListGridData.find(row => row.stepOrder == data.data.workOrderHoldStepOrder && row.stepOrderSub == data.data.workOrderHoldStepOrderSub);
                } else {
                    this.warningMessage = this.vari[0].NO_ROUTING_EXISTS_FOR_WORK_ORDER_STEP;
                    angular.element('#stepOrderWarning').modal('show');
                }
            }
        });
    }

    getStepOrderListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getStepOrderListGridColumns(this.vari[0]);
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
            if (this.multipleSelect) {
                getGridInstance(this.stepOrderListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.stepOrderListGridContainer).option('selection.mode', 'single');
            }
            var dataGrid = getGridInstance(this.stepOrderListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0 && !this.stepOrderRowData) {
                e.component.selectRowsByIndexes(0);
                this.stepOrderRowData = e.component.getSelectedRowsData(0)[0];
            } else {
                dataGrid.selectRows(this.stepOrderRowData, false);
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.stepOrderRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.stepOrderGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getStepOrderListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER,
            },
            {
                "alignment": 'center',
                "dataField": 'routeRev',
                "caption":   lang.ROUTE_REVISION,
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE,
            },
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

        ];

        return this.columns;
    }

    stepOrderGridClickOK() {
        angular.element('#stepOrderQuery').modal('hide');
        let dataGrid = getGridInstance(this.stepOrderListGridContainer);
        parentScope.stepOrderFindFormGridClickOK(dataGrid.getSelectedRowsData());
    }

    stepOrderGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.stepOrderRowData = {};
    }
}

export function openStepOrderFindForm(pageScope, workOrder, operationCode, apliesToFilter, additionalParams = {
    "multipleSelection":     false,
    "fromWorkOrderHoldStep": false,
}) {
    parentScope = pageScope;
    if (workOrder) {
        self.multipleSelect = additionalParams.multipleSelection;
        self.findStepOrder(workOrder, operationCode, apliesToFilter, additionalParams);
    } else {
        self.warningMessage = self.vari[0].PLEASE_ENTER_VALID_WORK_ORDER_BEFORE_CONTINUING;
        angular.element('#stepOrderWarning').modal('show');
    }
}

export default StepOrderFindFormController;