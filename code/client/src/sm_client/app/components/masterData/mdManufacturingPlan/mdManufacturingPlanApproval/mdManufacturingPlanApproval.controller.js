'use strict';
import $log from 'hlog';
import MdManufacturingPlanController from '../mdManufacturingPlan.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../grid/grid.controller';

class MdManufacturingPlanApprovalController extends MdManufacturingPlanController {
    constructor(dataService, mdManufacturingPlanDomain, mdManufacturingPlanService, mdManufacturingPlanApprovalService, $state, $stateParams, $q, $scope, $timeout) {
        super('mdManufacturingPlanApproval', dataService, mdManufacturingPlanDomain, mdManufacturingPlanService, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.dataService = dataService;
        this.domain = mdManufacturingPlanDomain;
        this.mdManufacturingPlanService = mdManufacturingPlanService;
        this.mdManufacturingPlanApprovalService = mdManufacturingPlanApprovalService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.manufacturingPlanApprovalListGridContainer = this.enums.MANUFACTURER_LIST_GRID_CONTAINER;
        this.manufacturingPlanApprovalListGridGenericName = this.enums.MANUFACTURER_LIST_GENERIC_NAME;
        let self = this;
        this.manufacturingPlanApprovalListData = [];

        if (!this.vari) {
            this.initLanguage($timeout);
        }
        this.loadData();
    }

    loadData() {
        this.manufacturingPlanApprovalListGridConfig = this.getListGridConfig(this);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            enabled: true
        };
        gridConfig.scrolling = {
            mode: 'infinite'
        };
        gridConfig.selection = {
            mode: 'multiple'
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'planItem',
                caption: lang.PLAN_ITEM
            },
            {
                alignment: 'center',
                dataField: 'itemValue',
                caption: lang.ITEM_VALUE
            },
            {
                alignment: 'center',
                dataField: 'revision',
                caption: lang.REVISION
            },
            {
                alignment: 'center',
                dataField: 'respForApproval',
                caption: lang.RESP_FOR_APPROVAL
            },
            {
                alignment: 'center',
                dataField: 'transactCompleted',
                caption: lang.TRANSACT_COMPLETED
            },
            {
                alignment: 'center',
                dataField: 'transactedBy',
                caption: lang.TRANSACTED_BY
            },
            {
                alignment: 'center',
                dataField: 'approvalStatus',
                caption: lang.APPROVAL_STATUS
            }
        ];
        return columns;
    }
}

export default MdManufacturingPlanApprovalController;