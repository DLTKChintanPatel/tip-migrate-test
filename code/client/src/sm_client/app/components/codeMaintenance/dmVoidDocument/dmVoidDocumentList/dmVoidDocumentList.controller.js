// LINT_TAG CB0ECAB39C479865B54E05D8AAFF62BD2FF0637896E3C4B4A5D26E47F772521F
'use strict';
import $log from 'hlog';
import dmVoidDocumentController from '../dmVoidDocument.controller';
import GridController from '../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
} from '../../../grid/grid.controller';

class dmVoidDocumentListController extends dmVoidDocumentController {
    constructor(dmVoidDocumentListService, dataService, $state, dmvoiddocumentdomain, $stateParams, $q, $scope, $timeout) {
        super('dmVoidDocumentList', dataService, dmvoiddocumentdomain, dmVoidDocumentListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = dmvoiddocumentdomain;
        this.dmVoidDocumentListService = dmVoidDocumentListService;
        this.userData = this.dataService.getUser().getUserData();
        this.domain.voidDocumentDataEdited = false;
        this.domain.disabledNavigationBar = false;
        this.VoidDocumentListGridData = [];
        this.gridListContainer = this.enums.DM_VOID_DOCUMENT_LIST_GRID_CONTAINER;
        this.genericName = this.enums.DM_VOID_DOCUMENT_LIST_GRID_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        var self = this;
        $scope.$on('DM_VOID_DOCUMENT_RECORD_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        $scope.$on('tip:logout', () => {
            $log.info("dmVoidDocumentList tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        this.loadGrid();
    }

    loadGrid() {
        this.VoidDocumentListGridData = [];
        if (this.domain.VoidDocumentList) {
            this.VoidDocumentListGridData = this.domain.VoidDocumentList;
        }
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.VoidDocumentListGridData.slice(),
            "paginate": false
        });
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.selectedVoidDocument, false);
    }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.gridListContainer);

            if (this.VoidDocumentListGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.selectedVoidDocument;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.dmVoidComplaintRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.dmVoidComplaintRowData) {
                        this.domain.selectedVoidDocument = self.dmVoidComplaintRowData;
                        this.domain.selectedVoidDocumentIndex = 0;
                    }
                } else if (lastSelectedRow) {
                    this.updateGridRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentGridDataResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentGridDataResults = items;
                            if (!self.domain.firstLoad) {
                                self.domain.selectedVoidDocumentIndex = 0;
                                self.domain.selectedVoidDocument = self.domain.currentGridDataResults[self.domain.selectedVoidDocumentIndex];
                                self.updateGridRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.genericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.genericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.dmvoiddocument.dmvoiddocumentformview');
                }
                this.domain.selectedVoidDocument = e.data;
                this.domain.selectedVoidDocumentIndex = this.domain.currentGridDataResults.indexOf(e.data);
                this.updateGridRow();
            }
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            superOnRowScroll(e);
        };
        return gridConfig;
    }

    getListGridColumns ( lang, userData) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'dmsn',
                "caption":   lang.DM_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'docTitle',
                "caption":   lang.TITLE,
            },
            {
                "alignment": 'center',
                "dataField": 'dmReferenceDoc',
                "caption":   lang.DOCUMENT,
            },
            {
                "alignment": 'center',
                "dataField": 'documentIdentifier',
                "caption":   lang.IDENTIFIER,
            },
            {
                "alignment": 'center',
                "dataField": 'docAuthor',
                "caption":   lang.AUTHOR,
            },
            {
                "alignment": 'center',
                "dataField": 'owner',
                "caption":   lang.OWNER,
            },
            {
                "alignment": 'center',
                "dataField": 'dmTypeCode',
                "caption":   lang.DM_TYPE_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'deptNumber',
                "caption":   lang.DEPARTMENT_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },

        ];
        return columns;
    }
}

export default dmVoidDocumentListController;