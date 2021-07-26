// LINT_TAG EE791CE66F6D57794A5B99A69964419E5E4A416174D993BFB812FB5F2D267E6B
'use strict';
import $log from 'hlog';
import InventoryStatusController from '../inventoryStatus.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from './../../../grid/grid.controller';

class InventoryStatusListController extends InventoryStatusController {
    constructor(inventoryStatusListService,
        dataService,
        $state,
        inventoryStatusDomain,
        $stateParams,
        $q,
        $scope,
        $location,
        $timeout, messageDialogBoxService) {
        super("inventoryStatusList", inventoryStatusListService, dataService, $state,
            inventoryStatusDomain, $stateParams, $q, $scope, messageDialogBoxService);
        super.activate();
        this.scope = $scope;
        this.$state = $state;
        this.inventoryStatusListService = inventoryStatusListService;
        this.parentScope = $scope.$parent.$parent.vm;
        let self = this;
        this.domain = inventoryStatusDomain;
        this.dataService = dataService;

        if (!this.domain.gridData.length) {
            this.getAllInventoryStatusData();
        }

        this.gridParameters = {
            "containerName":            this.vari[0].INVENTORY_STATUS_GRID_CONTAINER,
            "stateGenericName":         this.vari[0].INVENTORY_STATUS_GENERIC_NAME,
            "lang":                     this.vari[0],
            "securityGroups":           this.securityGroups,
            "savestate":                this.saveGridConfigOkClick,
            "deletestate":              this.onGridConfigDeleteClick,
            "selectedgridlayoutconfig":
                this.selectedGridLayoutConfig[
                    this.vari[0].INVENTORY_STATUS_GRID_CONTAINER]
        };
        this.gridParameters.gridConfig = this.getListGridConfig(this);

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        //Record Navigated
        $scope.$on('INVENTORY_STATUS_RECORD_CHANGED', function (event, arg) {
            let dataGrid = getGridInstance(self.gridParameters.containerName);
            dataGrid.selectRows(self.domain.currentSelectedRecord, false);
        });

        //Record Deleted
        $scope.$on('DM_CATEGORY_DELETED', function (event, arg) {
            self.updateFocusedRow(self.domain.currentSelectedRecord);
        });

        $scope.$on( 'tip:logout', () => {
            $log.info( "inventoryStatusList tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );

        this.domain.newRecord = false;
    }

    getAllInventoryStatusData() {
        let params = {
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit
        };
        this.inventoryStatusListService.getInventoryStatusListData(params).then( response => {
            if ( response.message ) {
                let warningMessage = response.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                for (let inventoryStatus of response.tcmInventoryStatusList) {
                    inventoryStatus.revisedAt = this.dateToFrmtDateDetailed(inventoryStatus.authoredAt);
                    inventoryStatus.revisedBy = inventoryStatus.author;
                    inventoryStatus.desc = inventoryStatus.description;
                }
                this.domain.originalGridData = response.tcmInventoryStatusList;
                this.domain.gridData = response.tcmInventoryStatusList;
            }
        } );
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.inventoryStatusContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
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
        gridConfig.columns = this.inventoryStatusListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 450;

        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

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
                    this.$state.go('app.codemaintenance.inventorystatus.inventorystatusformview');
                }
            }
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

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            superOnRowScroll(e);
        };

        return gridConfig;
    }
}

export default InventoryStatusListController;
