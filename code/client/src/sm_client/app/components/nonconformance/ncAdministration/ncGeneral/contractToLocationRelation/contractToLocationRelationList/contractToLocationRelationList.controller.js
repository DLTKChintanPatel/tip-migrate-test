// LINT_TAG F5240F42EEC700C335A5357C9553E7003A569756C90F1A3E874D206A9B1B12E9
'use strict';
import $log from 'hlog';
import contractToLocationRelationController from '../contractToLocationRelation.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../../../../grid/grid.controller';

class contractToLocationRelationListController extends contractToLocationRelationController {
    constructor(contractToLocationRelationListService, dataService, $state, contracttolocationrelationdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('contractToLocationRelationList', dataService, contracttolocationrelationdomain, contractToLocationRelationListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = contracttolocationrelationdomain;
        this.contractToLocationRelationListService = contractToLocationRelationListService;
        this.userData = this.dataService.getUser().getUserData();

        this.contractListGridData = [];
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        var self = this;
        $scope.$on('CONTRACT_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        $scope.$on('tip:logout', () => {
            $log.info("contractToLocationRelationList tip:logout");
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

export default contractToLocationRelationListController;