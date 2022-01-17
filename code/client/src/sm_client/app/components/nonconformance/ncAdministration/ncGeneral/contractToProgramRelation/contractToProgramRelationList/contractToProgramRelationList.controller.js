// LINT_TAG CC6EDF4A2FB835A526927C47DE6FE1BAF7AC8C4C4F1DAB40F18FE7E6E2CCA8B6
'use strict';
import $log from 'hlog';
import contractToProgramRelationController from '../contractToProgramRelation.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../../../../grid/grid.controller';

class contractToProgramRelationListController extends contractToProgramRelationController {
    constructor(contractToProgramRelationListService, dataService, $state, contracttoprogramrelationdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('contractToProgramRelationList', dataService, contracttoprogramrelationdomain, contractToProgramRelationListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);

        this.dataService = dataService;
        this.scope = $scope;
        this.domain = contracttoprogramrelationdomain;
        this.contractToProgramRelationListService = contractToProgramRelationListService;
        this.userData = this.dataService.getUser().getUserData();

        this.contractListGridData = [];
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        var self = this;
        $scope.$on('CONTRACT_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        $scope.$on('tip:logout', () => {
            $log.info("contractToProgramRelationList tip:logout");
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
        if (this.domain.contractList) {
            this.contractListGridData = this.domain.contractList;
        }
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.selectedContract, false);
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
            if (keys.length == 0 && self.domain.selectedContract == null) {
                e.component.selectRowsByIndexes(0);
                self.domain.selectedContractIndex = 0;
                self.domain.selectedContract = (self.domain.contractList && self.domain.contractList.length > 0) ? self.domain.contractList[0] : {};
                self.getContractData(self.domain.selectedContract, false);
            } else {
                // if (self.domain.contractList.length > 0) {
                e.component.selectRowsByIndexes(self.domain.contractList.indexOf(self.domain.selectedContract));
                self.domain.selectedContractIndex = self.domain.contractList.indexOf(self.domain.selectedContract);
                self.domain.selectedContract = self.domain.contractList[self.domain.contractList.indexOf(self.domain.selectedContract)];
                //}
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.selectedContractIndex = self.domain.contractList.indexOf(e.selectedRowsData[0]);
            self.domain.selectedContract = self.domain.contractList[self.domain.contractList.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.getContractData(self.domain.selectedContract, true);
                } else {
                    self.domain.selectedContractIndex = self.domain.contractList.indexOf(e.data);
                    self.domain.selectedContract = e.data;
                }
            }
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   lang.CONTRACT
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

export default contractToProgramRelationListController;