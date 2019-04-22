// LINT_TAG 17362430E2FC606612172D80885F00B0D80989C51416B2F8BCFE5DE3600F3755
'use strict';
import $log from 'hlog';
import ProgramToPlanApprovalRelationController from '../programToPlanApprovalRelation.controller';
import GridController from '../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from '../../../../grid/grid.controller';

class ProgramToPlanApprovalRelationListController extends ProgramToPlanApprovalRelationController
{
    constructor(programToPlanApprovalRelationListService, dataService, $state, programToPlanApprovalRelationDomain, $stateParams, $q, $scope, $location, $timeout, programToPlanApprovalRelationService, messageDialogBoxService){
        super("programToPlanApprovalRelationList", programToPlanApprovalRelationService, dataService, $state, programToPlanApprovalRelationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.programToPlanApprovalRelationListService = programToPlanApprovalRelationListService;
        this.parentScope = $scope.$parent;

        this.programToPlanApprovalRelationGridContainer = this.enums.PROGRAM_TO_PLAN_APPROVAL_GRID_CONTAINER;
        this.programToPlanApprovalRelationGridGenericName = this.enums.PROGRAM_TO_PLAN_APPROVAL_GRID_GENERIC_NAME;
        let self = this;

        $scope.$on('PROGRAM_CODE_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        
        this.loadData();
    }

    loadData() {
        this.programToPlanApprovalRelationGridConfig = this.getProgramCodetListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.programToPlanApprovalRelationGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedProgramCodeRecord);
    }

    getProgramCodetListGridConfig(self){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.programToPlanApprovalRelationListService.getProgramCodeListGridColumns(this.vari[0]);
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
            this.domain.originalProgramCodeGridData = e.component.getVisibleRows().map(row => row.data);
            if(self.domain.originalProgramCodeGridData.length > 0){
                var keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = self.domain.currentSelectedProgramCodeRecord;
                if(keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))){
                    e.component.selectRowsByIndexes(0);
                    self.domain.currentSelectedProgramCodeRecord = e.component.getSelectedRowsData()[0];
                } else{
                    e.component.selectRows(this.domain.currentSelectedProgramCodeRecord, false);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.domain.currentSelectedProgramCodeRecord = e.component.getSelectedRowsData()[0];
        };

        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
                this.$state.go('app.programtoplanapprovalrelation.programtoplanapprovalrelationformview');
            }else{
                this.domain.currentSelectedProgramCodeRecord = e.data;
            }
        };
        return gridConfig;
    }
}

export default ProgramToPlanApprovalRelationListController;
