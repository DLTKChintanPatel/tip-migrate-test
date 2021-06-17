// LINT_TAG C0039D368DB8A0A92D04FEBDAC2B3825FF8ED8A037CFB61DE03173FED8945530
'use strict';
import $log from 'hlog';
import rskVoidController from '../rskVoid.controller';
import GridController, { getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick } from '../../../grid/grid.controller';

class rskVoidListController extends rskVoidController {
    constructor(rskVoidListService, dataService, $state, rskvoiddomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('rskVoidList', dataService, rskvoiddomain, rskVoidListService, $state, $stateParams, $q, $scope, $timeout);
        this.rskVoidListService = rskVoidListService;
        this.messageDialogBoxService = messageDialogBoxService;

        this.rskVoidGridContainer = "rskVoidGridContainer";
        this.rskVoidListGenericName = this.enums.RSK_VOID_LIST_GENERIC_NAME;
        this.rskVoidGridConfig = this.getRSKVoidGridConfig(this);

        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.voidGridData,
            "paginate": false
        });

        var self = this;
        $scope.$on('RSK_VOID_CHANGED', function () {
            self.changeSelectedRow();
        });
    }

    getRSKVoidGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.rskVoidListService.getListGridColumns(self.vari[0]);
        self.baseColumnCount = gridConfig.columns.length;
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
            "mode": "standard"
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
            $log.info('onContentReady', e);
            superOnContentReady(e);
            if (self.domain.voidGridData.length > 0) {
                let filter = e.component.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;

                if (self.domain.currentVoidIndex < 0) {
                    e.component.selectRowsByIndexes([ 0 ]);
                    self.domain.currentVoidIndex = 0;
                    self.domain.currentVoidRecord = self.domain.voidGridData[0];
                } else {
                    $log.info("currentVoidIndex:", self.domain.currentVoidIndex);
                    e.component.selectRows([ self.domain.currentVoidRecord ]);
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);
                self.domain.currentGridResults = self.domain.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.domain.mapSource.load().done(items => {
                        self.domain.currentGridResults = items;
                        self.domain.currentVoidIndex = self.domain.currentGridResults.indexOf(self.domain.currentVoidRecord);
                        if (self.domain.currentVoidIndex < 0) {
                            self.domain.currentVoidIndex = 0;
                        }
                        self.domain.currentVoidRecord = self.domain.currentGridResults[self.domain.currentVoidIndex];
                    });
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToFormViewTab(e);
                } else {
                    self.domain.currentVoidIndex = self.domain.currentGridResults.indexOf(e.data);
                    self.domain.currentVoidRecord = self.domain.currentGridResults[self.domain.currentVoidIndex];
                }
            }
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            superOnRowScroll(e);
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.rskVoidGridContainer, self.rskVoidListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.rskVoidGridContainer, self.rskVoidListGenericName, self.gridConfigList, self.vari[0], false);
        };

        return gridConfig;
    }

    changeSelectedRow() {
        $log.info("changeSelectedRow: ", this.domain.currentVoidIndex);
        let dataGrid = getGridInstance(this.rskVoidGridContainer);
        dataGrid.selectRows([ this.domain.currentVoidRecord ]);
        dataGrid.repaintRows([ this.domain.currentVoidIndex ]);
    }

    navToFormViewTab() {
        this.navigateToPage("rskvoidform", null, false);
    }
}

export default rskVoidListController;
