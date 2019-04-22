// LINT_TAG 7B6549AFC1FEA861B98B68347FA1AF406C52C5CCE71C01AB36CBBA0FB4EFB490
'use strict';
import $log from 'hlog';
import PlanningApprovalTypeController from '../planningApprovalType.controller';
import GridController from '../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from '../../../../grid/grid.controller';

class PlanningApprovalTypeListController extends PlanningApprovalTypeController
{
    constructor(planningApprovalTypeListService, dataService, $state, planningApprovalTypeDomain, $stateParams, $q, $scope, $location, $timeout, planningApprovalTypeService, messageDialogBoxService){
        super("planningApprovalTypeList", planningApprovalTypeService, dataService, $state, planningApprovalTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.planningApprovalTypeListService = planningApprovalTypeListService;
        this.parentScope = $scope.$parent;

        this.planningApprovalTypeGridContainer = this.enums.PLANNING_APPROVAL_TYPE_GRID_CONTAINER;
        this.planningApprovalTypeGridGenericName = this.enums.PLANNING_APPROVAL_TYPE_GRID_GENERIC_NAME;
        let self = this;

        $scope.$on('APPROVAL_TYPE_RECORD_CHANGES', function (event, arg) {
            self.changeSelectedRow();
        });
        
        this.loadData();
    }

    loadData() {
        this.planningApprovalTypeGridConfig = this.getPlanningApprovalTypetListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.planningApprovalTypeGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedApprovalTypeRecord);
    }

    getPlanningApprovalTypetListGridConfig(self){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.planningApprovalTypeListService.getPlanningApprovalTypeListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        gridConfig.scrolling = {
            mode: 'infinite'
        };
        gridConfig.bindingOptions = {
            dataSource: 'vm.results'
        };

        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            self.domain.originalApprovalTypeGridData = e.component.getVisibleRows().map(row => row.data);
            if(self.domain.originalApprovalTypeGridData.length > 0){
                var keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = self.domain.currentSelectedApprovalTypeRecord;
                if(keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))){
                    e.component.selectRowsByIndexes(0);
                    self.domain.currentSelectedApprovalTypeRecord = e.component.getSelectedRowsData()[0];
                } else{
                    e.component.selectRows(self.domain.currentSelectedApprovalTypeRecord, false);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.currentSelectedApprovalTypeRecord = e.component.getSelectedRowsData()[0];
        };

        gridConfig.onRowClick = (e) => {
            self.domain.currentSelectedApprovalTypeRecord = e.data;
            self.navigateToApprovalTypeTab();
        };
        return gridConfig;
    }
}

export default PlanningApprovalTypeListController;
