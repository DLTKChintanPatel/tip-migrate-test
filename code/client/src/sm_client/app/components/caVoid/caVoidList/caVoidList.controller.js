// LINT_TAG E66F1262810A64C1B7957D637F559168FBC4FCA47DFC2FD1263A89D678941C13
'use strict';
import $log from 'hlog';
import caVoidController from '../caVoid.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDoubleClick, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

class caVoidListController extends caVoidController {
    constructor(caVoidListService, dataService, $state, cavoiddomain, $stateParams, $q, $scope, $timeout) {
        super('caVoidList', dataService, cavoiddomain, caVoidListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.caVoidListService = caVoidListService;

        this.caVoidGridContainer = this.enums.CA_VOID_GRID_CONTAINER;
        this.caVoidGridGenericName = this.enums.CA_VOID_GRID_GENERIC_NAME;
        this.caVoidGridConfig = this.getCaVoidGridConfig(this);

        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.voidGridData,
            "paginate": false
        });

        var self = this;
        $scope.$on('CA_VOID_CHANGED', function () {
            self.changeSelectedRow();
        });
    }

    getCaVoidGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.caVoidListService.getListGridColumns(self.vari[0]);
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
        // gridConfig.scrolling = {
        //     "mode": "standard"
        // };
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

                if (!self.domain.currentVoidRecord || self.domain.currentVoidIndex < 0) {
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
        gridConfig.stateStoring = initGridStateStoring(self, self.caVoidGridContainer, self.caVoidGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.caVoidGridContainer, self.caVoidGridGenericName, self.gridConfigList, self.vari[0]);
        };

        return gridConfig;
    }

    changeSelectedRow() {
        $log.info("changeSelectedRow: ", this.domain.currentVoidIndex);
        let dataGrid = getGridInstance(this.caVoidGridContainer);
        // if (dataGrid.pageSize() != 8) {
        //     dataGrid.pageSize(8);
        // }
        dataGrid.selectRows([ this.domain.currentVoidRecord ], false);
        this.scrollToSelectedListRow(dataGrid, this.domain.currentVoidIndex);
        // dataGrid.repaintRows([ this.domain.currentVoidIndex ]);
    }

    scrollToSelectedListRow ( dataGrid, rowIndex ) {
        if ( rowIndex >= 0 ) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor( rowIndex / pgSize );
            if ( pageIndex !== dataGrid.pageIndex() ) {
                dataGrid.pageIndex( pageIndex );
            }
        }
    }

    warningClickOk() {
        angular.element('#warningMessCaVoidList').modal('hide');
    }

    navToFormViewTab() {
        this.navigateToPage("cavoidform", null, false);
    }
}

export default caVoidListController;
