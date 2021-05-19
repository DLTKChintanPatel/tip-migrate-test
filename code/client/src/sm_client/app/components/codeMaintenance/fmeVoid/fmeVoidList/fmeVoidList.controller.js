// LINT_TAG 8E7B80A718F5C24AD8D9E501957D01E105EF9930C18DC855D889EA5A7BBB9DB0
'use strict';
import $log from 'hlog';
import fmeVoidController from '../fmeVoid.controller';
import GridController, { getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick } from '../../../grid/grid.controller';

class fmeVoidListController extends fmeVoidController {
    constructor(fmeVoidListService, dataService, $state, fmevoiddomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('fmeVoidList', dataService, fmevoiddomain, fmeVoidListService, $state, $stateParams, $q, $scope, $timeout);
        this.fmeVoidListService = fmeVoidListService;
        this.messageDialogBoxService = messageDialogBoxService;

        this.fmeVoidGridContainer = this.enums.FME_VOID_LIST_GRID_CONTAINER;
        this.fmeVoidListGenericName = this.enums.FME_VOID_LIST_GENERIC_NAME;
        this.fmeVoidGridConfig = this.getFMEVoidGridConfig(this);

        this.isFilteredOrSorted = false;

        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.voidGridData,
            "paginate": false
        });

        var self = this;
        $scope.$on('FME_VOID_CHANGED', function () {
            self.changeSelectedRow();
        });
    }

    getFMEVoidGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.fmeVoidListService.getListGridColumns(self.vari[0]);
        self.baseColumnCount = gridConfig.columns.length;
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'row',
            "allowUpdating": false,
            "allowDeleting": false,
            "allowAdding":   false
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            'dataSource': 'vm.results'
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
                    self.domain.currentVoidRecord = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRows([ self.domain.currentVoidRecord ], false);
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);
                self.domain.currentGridResults = self.domain.mapSource.store()._array;

                if (filter || sortOptions || self.isFilteredOrSorted) {
                    self.isFilteredOrSorted = filter || sortOptions;
                    self.domain.mapSource.load().done(items => {
                        self.domain.currentGridResults = items;
                        let oldCurrentVoidIndex = self.domain.currentVoidIndex;
                        let oldCurrentVoidRecord = self.domain.currentVoidRecord;
                        self.domain.currentVoidIndex = self.domain.currentGridResults.indexOf(self.domain.currentVoidRecord);
                        if (self.domain.currentVoidIndex < 0) {
                            self.domain.currentVoidIndex = 0;
                            self.domain.currentVoidRecord = null;
                        } else {
                            self.domain.currentVoidRecord = self.domain.currentGridResults[self.domain.currentVoidIndex];
                            if (self.domain.currentVoidIndex != oldCurrentVoidIndex || self.domain.currentVoidRecord != oldCurrentVoidRecord) {
                                self.changeSelectedRow();
                            }
                        }
                    });
                }
            }
        };
        gridConfig.onRowClick = (e) => {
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
            superOnRowScroll(e);
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.fmeVoidGridContainer, self.fmeVoidListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.fmeVoidGridContainer, self.fmeVoidListGenericName, self.gridConfigList, self.vari[0], false);
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.fmeVoidGridContainer);
        dataGrid.selectRows([ this.domain.currentVoidRecord ]);
        this.scrollToSelectedListRow(dataGrid, this.domain.currentVoidIndex);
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

    navToFormViewTab() {
        this.navigateToPage("fmevoidform", null, false);
    }
}

export default fmeVoidListController;
