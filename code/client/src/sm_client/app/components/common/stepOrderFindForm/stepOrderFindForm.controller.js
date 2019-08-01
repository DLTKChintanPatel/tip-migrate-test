// LINT_TAG 71D8A1BAF83AB33D2B4E2D6F24EB281F69A50D9B9F5FA8B6B8D6A9F98F127E03
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getGridInstance } from '../../grid/grid.controller';
var parentScope = {};
var self;

class StepOrderFindFormController {
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'stepOrderFindForm';
        this.dataService = dataService;
        this.stepOrderListGridContainer = 'stepOrderListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        self = this;
        this.initialize();
    }

    initialize() {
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

    findStepOrder(workOrder, operationCode) {
        this.stepOrderListGridData = [];
        let params = {
            "workOrder":     workOrder,
            "operationCode": operationCode,
            "businessUnit":  this.userData.businessUnit
        };

        this.dataService.findWorkOrderOperationStepsList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#stepOrderWarning').modal('show');
            } else {
                if (data.data.operationCodeList.length > 0) {
                    angular.element('#stepOrderQuery').modal('show');
                    this.stepOrderListGridData = data.data.operationCodeList;
                } else {
                    this.warningMessage = this.vari[0].INVALID_OPERATION_ROUTING_COMBINATION;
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
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.stepOrderRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.stepOrderRowData = e.data;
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

export function openStepOrderFindForm(pageScope, workOrder, operationCode) {
    parentScope = pageScope;
    if (workOrder != null && workOrder != undefined) {
        self.findStepOrder(workOrder, operationCode);
    } else {
        self.warningMessage = self.vari[0].PLEASE_ENTER_VALID_WORK_ORDER_BEFORE_CONTINUING;
        angular.element('#stepOrderWarning').modal('show');
    }
}

export default StepOrderFindFormController;