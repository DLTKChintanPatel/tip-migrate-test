// LINT_TAG BFCC0594D35A38FEAF61F5AFA2277787A48916AF5291E7C145582138B2BFA88
'use strict';
import $log from 'hlog';
import CmVoidController from '../cmVoid.controller';
import GridController, {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
    getAllSortOptions,
} from '../../../../../grid/grid.controller';

class CmVoidListController extends CmVoidController {
    constructor(cmVoidListService, dataService, $state, cmVoidDomain, cmVoidService, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('cmVoidList', dataService, cmVoidDomain, cmVoidService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.cmVoidListService = cmVoidListService;

        this.cmVoidGridContainer = this.enums.CM_VOID_LIST_GRID_CONTAINER;
        this.cmVoidListGenericName = this.enums.CM_VOID_LIST_GENERIC_NAME;
        this.cmVoidGridConfig = this.getCmVoidGridConfig(this);

        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.voidGridData,
            "paginate": false
        });

        this.sortOptions = null;
        this.filter = null;
        this.firstCmVoidLoad = true;

        let self = this;
        $scope.$on('CM_VOID_CHANGED', function () {
            self.changeSelectedRow();
        });
    }

    getCmVoidGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.cmVoidListService.getListGridColumns(self.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            e.component.beginUpdate();
            $log.info('onContentReady', e);
            superOnContentReady(e);
            if (self.domain.voidGridData.length > 0) {
                if (self.firstCmVoidLoad) {
                    self.firstCmVoidLoad = false;
                    self.domain.currentGridResults = self.domain.mapSource.store()._array.slice();

                    if (!angular.equals(self.domain.gridSettings, {})) {
                        self.domain.gridSettings.selectedRowKeys = [];
                        e.component.state(self.domain.gridSettings);
                    }

                    let keys = e.component.getSelectedRowKeys();
                    if (keys.length == 0 && (self.domain.currentVoidRecord == null || angular.equals(self.domain.currentVoidRecord, {}))) {
                        self.domain.currentVoidRecord = self.domain.currentGridResults[0];
                    }
                    self.domain.currentVoidIndex = self.domain.currentGridResults.indexOf(self.domain.currentVoidRecord);
                    if (self.domain.currentVoidIndex >= 0) {
                        self.changeSelectedRow();
                    }
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);

                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.domain.mapSource.filter(self.filter ? self.filter : null);
                    self.domain.mapSource.sort(self.sortOptions ? self.sortOptions : null);

                    self.domain.mapSource.load().done((items) => {
                        $log.info('My filtered datasource', items);
                        self.domain.currentGridResults = items;
                        self.setRecordAfterSortOrFilterChanged();
                    });
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navigateToPage("cmvoidform", null, false);
                } else {
                    self.domain.currentVoidIndex = self.domain.currentGridResults.indexOf(e.data);
                    self.domain.currentVoidRecord = self.domain.currentGridResults[self.domain.currentVoidIndex];
                    self.changeSelectedRow();
                }
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.domain.currentVoidRecord = e.selectedRowsData[0];
                self.domain.currentVoidIndex = self.domain.currentGridResults.indexOf(e.selectedRowsData[0]);
            } else {
                self.clearGridSelection();
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.cmVoidGridContainer, self.cmVoidListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.cmVoidGridContainer, self.cmVoidListGenericName, self.gridConfigList, self.vari[0], false, gridConfig.columns);
        };

        return gridConfig;
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentVoidIndex = this.domain.currentGridResults.indexOf(this.domain.currentVoidRecord);
        if (this.domain.currentVoidIndex == -1) {
            if (this.domain.currentGridResults.length > 0) {
                this.domain.currentVoidIndex = 0;
                this.domain.currentVoidRecord = this.domain.currentGridResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
    }

    changeSelectedRow() {
        $log.info("changeSelectedRow: ", this.domain.currentVoidIndex);
        let dataGrid = getGridInstance(this.cmVoidGridContainer);
        dataGrid.selectRows(this.domain.currentVoidRecord, false).then(() => {
            this.scrollToSelectedListRow(dataGrid, this.domain.currentVoidIndex);
        });
    }

    clearGridSelection() {
        this.domain.currentVoidIndex = -1;
        this.domain.currentVoidRecord = null;
        let dataGrid = getGridInstance(this.cmVoidGridContainer);
        if (dataGrid) {
            let keys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(keys);
        }
    }
}

export default CmVoidListController;
