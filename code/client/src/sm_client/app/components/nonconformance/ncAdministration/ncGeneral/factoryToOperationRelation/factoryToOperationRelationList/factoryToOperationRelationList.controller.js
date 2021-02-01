// LINT_TAG 852FA998D1D43BA285D7A31E7B5F46F1BD5332EDC438328AC383A432B715A033
'use strict';
import $log from 'hlog';
import factoryToOperationRelationController from '../factoryToOperationRelation.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../../../../grid/grid.controller';

class factoryToOperationRelationListController extends factoryToOperationRelationController {
    constructor(factoryToOperationRelationListService, dataService, $state, factorytooperationrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('factoryToOperationRelationList', dataService, factorytooperationrelationdomain, factoryToOperationRelationListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = factorytooperationrelationdomain;
        this.factoryToOperationRelationListService = factoryToOperationRelationListService;
        this.userData = this.dataService.getUser().getUserData();

        this.factoryListGridData = [];
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        var self = this;
        $scope.$on('FACTORY_CODE_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        $scope.$on('tip:logout', () => {
            $log.info("factoryToOperationRelationList tip:logout");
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
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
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

export default factoryToOperationRelationListController;