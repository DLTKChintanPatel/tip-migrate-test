// LINT_TAG 3D2F8393AD61FE2A95832CEBD0237F82E4FD0E36517703D79B779E1EEBC04BC7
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

class PlanningApprovalTypeListController extends PlanningApprovalTypeController {
    constructor(planningApprovalTypeListService, dataService, $state, planningApprovalTypeDomain, $stateParams, $q, $scope, $location, $timeout, planningApprovalTypeService, messageDialogBoxService) {
        super("planningApprovalTypeList", planningApprovalTypeService, dataService, $state, planningApprovalTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.planningApprovalTypeListService = planningApprovalTypeListService;
        this.parentScope = $scope.$parent;
        this.domain = planningApprovalTypeDomain;
        this.planningApprovalTypeGridContainer =  this.enums.PLANNING_APPROVAL_TYPE_GRID_CONTAINER,
        this.planningApprovalTypeGridGenericName = this.enums.PLANNING_APPROVAL_TYPE_GRID_GENERIC_NAME,

        this.gridParameters = {
            "containerName":    this.enums.PLANNING_APPROVAL_TYPE_GRID_CONTAINER,
            "stateGenericName": this.enums.PLANNING_APPROVAL_TYPE_GRID_GENERIC_NAME,
            "lang":             this.vari[0],
            "securityGroups":   this.securityGroups,
            "savestate":        this.saveGridConfigOkClick,
            "deletestate":      this.onGridConfigDeleteClick
        };
        let self = this;

        this.gridParameters.gridConfig = this.getListGridConfig(this);

        // $timeout(() => {
        //     this.gridParameters.selectedgridlayoutconfig = this.selectedGridLayoutConfig[
        //         this.enums.PLANNING_APPROVAL_TYPE_GRID_CONTAINER];
        // }, 0);

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        //Record Navigated
        $scope.$on('APPROVAL_TYPE_RECORD_CHANGED', function (event, arg) {
            let dataGrid = getGridInstance(self.gridParameters.containerName);
            dataGrid.selectRows(self.domain.currentSelectedRecord, false);
        });

        //Record Deleted
        $scope.$on('APPROVAL_TYPE_DELETED', function (event, arg) {
            self.updateFocusedRow(self.domain.currentSelectedRecord);
        });
    }

    updateFocusedRow(row) {
        this.domain.currentSelectedRecord = row;
        this.domain.currentRecordIndex = this.domain.visibleItems.indexOf(row);
        let dataGrid = getGridInstance(this.gridParameters.containerName);
        dataGrid.selectRows(row, false);
        this.domain.setBrowseModeBtnState();
        this.domain.formMode = this.enums.FROM_MODE_BROWSE;
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.planningApprovalTypeListService.getPlanningApprovalTypeListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.height = 450;

        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

        gridConfig.stateStoring = initGridStateStoring(self,
            self.gridParameters.containerName,
            self.gridParameters.stateGenericName);

        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self,
                self.gridParameters.containerName,
                self.gridParameters.stateGenericName,
                self.gridConfigList,
                self.vari[0]);
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.updateFocusedRow(e.data);

                if (gridDoubleClick(e)) {
                    this.$state.go('app.planningapprovaltype.planningapprovaltypeformview');
                }
            }
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            superOnRowScroll(e);
        };

        //Focus row in the grid, when visiting the tab
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);

            let grid = getGridInstance(self.gridParameters.containerName);
            let visibleItems = grid.getDataSource().items();
            self.domain.visibleItems = visibleItems;

            if (visibleItems.length > 0) {
                if (self.domain.currentRecordIndex == -1) {
                    self.updateFocusedRow(grid.getKeyByRowIndex(0));
                } else {
                    //There is already some data
                    let row = self.domain.currentSelectedRecord;

                    if (visibleItems.indexOf(row) == -1) {
                        //Selected row not in visible list
                        self.updateFocusedRow(grid.getKeyByRowIndex(0));
                    } else {
                        //Found the selected row
                        self.updateFocusedRow(row);
                    }
                }
            } else {
                self.domain.currentSelectedRecord = {};
                self.domain.currentRecordIndex = -1;
            }

            self.domain.setBrowseModeBtnState();
        };

        return gridConfig;
    }
}

export default PlanningApprovalTypeListController;
