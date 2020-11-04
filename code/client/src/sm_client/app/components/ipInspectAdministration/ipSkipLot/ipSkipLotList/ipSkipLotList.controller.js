// LINT_TAG E727D970F58A5A2C011CBA517A5436F6717BB5DEF0BA21F7B95AE44E8A2E5EFE
'use strict';
import $log from 'hlog';
import IpSkipLotController from '../IpSkipLot.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';

class IpSkipLotListController extends IpSkipLotController {
    constructor(ipSkipLotFormViewService, dataService, $state, ipSkipLotDomain, $q, $scope, $timeout, ipSkipLotService, messageDialogBoxService, ipSkipLotListService) {
        super("ipSkipLotFormView", ipSkipLotService, dataService, $state, ipSkipLotDomain, $q, $scope, $timeout, messageDialogBoxService, ipSkipLotListService);
        this.scope = $scope;
        this.ipSkipLotFormViewService = ipSkipLotFormViewService;
        this.ipSkipLotListService = ipSkipLotListService;

        this.scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.gridListContainer = this.enums.IP_SKIP_LOT_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.IP_SKIP_LOT_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        this.skipLotListGridData = [];
        if (this.domain.originalGridData) {
            this.skipLotListGridData = this.domain.originalGridData;
        }

        $scope.$on('CANCEL_CHANGES', function () {
            self.record = self.updateGridRow();
        });

        $scope.$on('RECORD_CHANGED', function () {
            self.record = self.updateGridRow();
        });
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.ipSkipLotListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.scrolling = {
            'mode': 'virtual'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            let grid = getGridInstance(self.gridListContainer);
            self.domain.visibleItems = grid.getDataSource().items();
            if (self.domain.originalGridData.length > 0) {
                if (keys.length == 0 && self.domain.currentSelectedRecord == null) {
                    e.component.selectRowsByIndexes(0);
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = (self.domain.originalGridData && self.domain.originalGridData.length > 0) ? self.domain.originalGridData[0] : {};
                } else {
                    e.component.selectRowsByIndexes(self.domain.visibleItems.indexOf(self.domain.currentSelectedRecord));
                    self.domain.currentRecordIndex = self.domain.visibleItems.indexOf(self.domain.currentSelectedRecord);
                    self.domain.currentSelectedRecord = self.domain.visibleItems[self.domain.visibleItems.indexOf(self.domain.currentSelectedRecord)];
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.currentRecordIndex = self.domain.visibleItems.indexOf(e.selectedRowsData[0]);
            self.domain.currentSelectedRecord = self.domain.visibleItems[self.domain.visibleItems.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (gridDoubleClick(e)) {
                self.navToFormViewTab();
            } else {
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.visibleItems.indexOf(e.data);
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }
}

export default IpSkipLotListController;
