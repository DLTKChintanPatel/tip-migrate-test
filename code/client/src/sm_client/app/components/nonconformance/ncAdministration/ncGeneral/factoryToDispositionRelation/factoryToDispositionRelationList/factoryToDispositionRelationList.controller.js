// LINT_TAG 66E769F4436E29C88DA7D83234A0204FFC73CEF1D4C323C6ECC6F86191CD292
'use strict';
import $log from 'hlog';
import factoryToDispositionRelationController from '../factoryToDispositionRelation.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick,  getAllSortOptions } from '../../../../../grid/grid.controller';

class factoryToDispositionRelationListController extends factoryToDispositionRelationController {
    constructor(factoryToDispositionRelationListService, dataService, $state, factorytodispositionrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('factoryToDispositionRelationList', dataService, factorytodispositionrelationdomain, factoryToDispositionRelationListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = factorytodispositionrelationdomain;
        this.factoryToDispositionRelationListService = factoryToDispositionRelationListService;
        this.userData = this.dataService.getUser().getUserData();

        this.factoryListGridData = [];
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        var self = this;
        $scope.$on('FACTORY_CODE_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        $scope.$on('tip:logout', () => {
            $log.info("factoryToDispositionRelationList tip:logout");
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

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });

        this.activate();
    }

    activate() {
        if (this.domain.originalGridData) {
            this.factoryListGridData = this.domain.originalGridData;
        }
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.selectedFactory, false);
    }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.gridListContainer);
            if (self.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = getAllSortOptions(dataGrid);

                let lastSelectedRow = self.domain.selectedFactory;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && self.objectIsEmpty(lastSelectedRow)) {
                    e.component.selectRowsByIndexes(0);
                    self.selectedFactoryData = e.component.getSelectedRowsData(0)[0];
                    if (self.selectedFactoryData) {
                        self.domain.selectedFactoryIndex = 0;
                        self.setRecord(self.selectedFactoryData);
                    }
                } else if (lastSelectedRow) {
                    self.updateGridRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.factoryList = self.mapSource.store()._array;

                if (filter || sortOptions || self.isFilteredOrSorted) {
                    self.isFilteredOrSorted = filter || sortOptions;
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.factoryList = items;
                            if (!self.domain.firstLoad) {
                                const newCurrentRecordIndex = items.indexOf(self.domain.selectedFactory);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.selectedFactoryIndex = 0;
                                    self.setRecord(self.domain.factoryList[self.domain.selectedFactoryIndex]);
                                } else {
                                    self.domain.selectedFactoryIndex = newCurrentRecordIndex;
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            superOnRowScroll(e);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.getFactoryData(self.domain.selectedFactory, true);
                } else {
                    self.domain.selectedFactoryIndex = self.domain.factoryList.indexOf(e.data);
                    self.domain.selectedFactory = e.data;
                    self.updateGridRow();
                    self.domain.factoryDispositionData = null;
                }
            }
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'factoryCode',
                "caption":   lang.FACTORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'factoryDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }
}

export default factoryToDispositionRelationListController;