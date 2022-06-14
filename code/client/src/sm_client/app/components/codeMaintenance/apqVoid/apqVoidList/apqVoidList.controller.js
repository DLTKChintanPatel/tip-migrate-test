// LINT_TAG 7E68E2D0217F463F9EBAE6F52789DE1E0E785A68E95FC159AE0402A0A647255E
'use strict';
import $log from 'hlog';
import apqVoidController from '../apqVoid.controller';
import GridController, { getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick } from '../../../grid/grid.controller';

class apqVoidListController extends apqVoidController {
    constructor(apqVoidListService, dataService, $state, apqvoiddomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('apqVoidList', dataService, apqvoiddomain, apqVoidListService, $state, $stateParams, $q, $scope, $timeout);
        this.apqVoidListService = apqVoidListService;
        this.messageDialogBoxService = messageDialogBoxService;

        this.apqVoidGridContainer = "apqVoidGridContainer";
        this.apqVoidListGenericName = this.enums.APQ_VOID_LIST_GENERIC_NAME;
        this.apqVoidGridConfig = this.getAPQVoidGridConfig(this);

        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData,
            "paginate": false
        });

        var self = this;
        $scope.$on('APQ_VOID_CHANGED', function () {
            self.changeSelectedRow();
        });
    }

    getAPQVoidGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.apqVoidListService.getListGridColumns(self.vari[0]);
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
            'dataSource':            'results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            if (self.domain.originalGridData.length > 0) {
                let filter = e.component.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;

                if (self.domain.currentRecordIndex < 0) {
                    e.component.selectRowsByIndexes([ 0 ]);
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = self.domain.originalGridData[0];
                } else {
                    $log.info("currentRecordIndex:", self.domain.currentRecordIndex);
                    e.component.selectRows([ self.domain.currentSelectedRecord ]);
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);
                self.domain.currentGridResults = self.domain.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.domain.mapSource.load().done(items => {
                        self.domain.currentGridResults = items;
                        self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(self.domain.currentSelectedRecord);
                        if (self.domain.currentRecordIndex < 0) {
                            self.domain.currentRecordIndex = 0;
                        }
                        self.domain.currentSelectedRecord = self.domain.currentGridResults[self.domain.currentRecordIndex];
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
                    self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(e.data);
                    self.domain.currentSelectedRecord = self.domain.currentGridResults[self.domain.currentRecordIndex];
                }
            }
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            superOnRowScroll(e);
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.apqVoidGridContainer, self.apqVoidListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.apqVoidGridContainer, self.apqVoidListGenericName, self.gridConfigList, self.vari[0], false);
        };

        return gridConfig;
    }

    changeSelectedRow() {
        $log.info("changeSelectedRow: ", this.domain.currentRecordIndex);
        let dataGrid = getGridInstance(this.apqVoidGridContainer);
        dataGrid.selectRows([ this.domain.currentSelectedRecord ]);
        dataGrid.repaintRows([ this.domain.currentRecordIndex ]);
    }

    navToFormViewTab() {
        this.navigateToPage("apqvoidform", null, false);
    }
}

export default apqVoidListController;
