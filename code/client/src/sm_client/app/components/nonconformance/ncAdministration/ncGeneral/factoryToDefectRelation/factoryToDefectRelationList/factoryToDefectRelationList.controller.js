// LINT_TAG DD213522B35E72FB4560C51FD7044D5E845542544E5F1C0A76A7CA69B4AABBF3
'use strict';
import $log from 'hlog';
import factoryToDefectRelationController from '../factoryToDefectRelation.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../../../../grid/grid.controller';

class factoryToDefectRelationListController extends factoryToDefectRelationController {
    constructor(factoryToDefectRelationListService, dataService, $state, factorytodefectrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('factoryToDefectRelationList', dataService, factorytodefectrelationdomain, factoryToDefectRelationListService, $state, $stateParams, $q, $scope, $timeout);

        this.dataService = dataService;
        this.scope = $scope;
        this.domain = factorytodefectrelationdomain;
        this.factoryToDefectRelationListService = factoryToDefectRelationListService;
        this.userData = this.dataService.getUser().getUserData();

        this.factoryCodeListGridData = [];
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        var self = this;
        $scope.$on('FACTORY_CODE_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        $scope.$on('tip:logout', () => {
            $log.info("factoryToDefectRelationList tip:logout");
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
        if (this.domain.factoryCodeList) {
            this.factoryCodeListGridData = this.domain.factoryCodeList;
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
                self.domain.selectedFactory = (self.domain.factoryCodeList && self.domain.factoryCodeList.length > 0) ? self.domain.factoryCodeList[0] : {};
                self.getFactoryData(self.domain.selectedFactory, false);
            } else {
                // if (self.domain.factoryCodeList.length > 0) {
                e.component.selectRowsByIndexes(self.domain.factoryCodeList.indexOf(self.domain.selectedFactory));
                self.domain.selectedFactoryIndex = self.domain.factoryCodeList.indexOf(self.domain.selectedFactory);
                self.domain.selectedFactory = self.domain.factoryCodeList[self.domain.factoryCodeList.indexOf(self.domain.selectedFactory)];
                //}
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.selectedFactoryIndex = self.domain.factoryCodeList.indexOf(e.selectedRowsData[0]);
            self.domain.selectedFactory = self.domain.factoryCodeList[self.domain.factoryCodeList.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.getFactoryData(self.domain.selectedFactory, true);
                } else {
                    self.domain.selectedFactoryIndex = self.domain.factoryCodeList.indexOf(e.data);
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

export default factoryToDefectRelationListController;