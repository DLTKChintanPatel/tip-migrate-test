// LINT_TAG 7847B7087D3EFF9EA20D8E3CB386391FC5BC0CD711E8F3C43F3780E9A9ECA8AA
'use strict';
import $log from 'hlog';
import factoryToDispositionRelationController from '../factoryToDispositionRelation.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../../../../grid/grid.controller';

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

        this.activate();
    }

    activate() {
        if (this.domain.factoryList) {
            this.factoryListGridData = this.domain.factoryList;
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
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && self.domain.selectedFactory == null) {
                e.component.selectRowsByIndexes(0);
                self.domain.selectedFactoryIndex = 0;
                self.domain.selectedFactory = (self.domain.factoryList && self.domain.factoryList.length > 0) ? self.domain.factoryList[0] : {};
                self.getFactoryData(self.domain.selectedFactory, false);
            } else {
                // if (self.domain.factoryList.length > 0) {
                e.component.selectRowsByIndexes(self.domain.factoryList.indexOf(self.domain.selectedFactory));
                self.domain.selectedFactoryIndex = self.domain.factoryList.indexOf(self.domain.selectedFactory);
                self.domain.selectedFactory = self.domain.factoryList[self.domain.factoryList.indexOf(self.domain.selectedFactory)];
                //}
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.selectedFactoryIndex = self.domain.factoryList.indexOf(e.selectedRowsData[0]);
            self.domain.selectedFactory = self.domain.factoryList[self.domain.factoryList.indexOf(e.selectedRowsData[0])];
            self.getFactoryData(self.domain.selectedFactory, false);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.getFactoryData(self.domain.selectedFactory, true);
                } else {
                    self.domain.selectedFactoryIndex = self.domain.factoryList.indexOf(e.data);
                    self.domain.selectedFactory = e.data;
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