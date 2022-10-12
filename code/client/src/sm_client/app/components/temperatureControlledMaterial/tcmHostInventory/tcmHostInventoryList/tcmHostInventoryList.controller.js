// LINT_TAG 6BE51D05E57A3EEA3B29BD5A36737D960DF969E186A68DCE85A3A01A79FE3524

import TcmHostInventoryController from '../tcmHostInventory.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getAllSortOptions, getToolBarConfig } from './../../../grid/grid.controller';
import $log from 'hlog';
import lodash from 'lodash';

class TcmHostInventoryListController extends TcmHostInventoryController {
    constructor(tcmHostInventoryListService, tcmHostInventoryDomain, $timeout, messageDialogBoxService, dataService, $state, $q, $scope) {
        super('tcmHostInventoryList', tcmHostInventoryListService, tcmHostInventoryDomain, $timeout, messageDialogBoxService, dataService, $state, $q, $scope);

        this.tcmHostInventoryListService = tcmHostInventoryListService;
        this.gridListContainer = this.enums.TCM_HOST_INVENTORY_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.TCM_HOST_INVENTORY_LIST_GRID_GENERIC_NAME;
        this.domain.activate();

        let queryArg = {
            "queryType":    'TCM_HOST_INV',
            "accessName":   '',
            "useDefault":   true,
            "loadFunction": this.queryData,
            "autoLoad":     false,
            "ctx":          this,
        };

        $scope.$on( 'SEND_QB_PREP', function () {
            $log.info( "Broadcast for prep_querybuilder" );
            $scope.$broadcast( "PREP_QUERYBUILDER", queryArg );
        } );

        this.gridListConfig = this.getGridListConfigs();
    }

    queryData(params) {
        this.tcmHostInventoryListService.getHostInventoryList(params).then(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.tcmHostInventoryGridData = data.tcmHostInventoryList;
                this.clearGridSelection();
                this.createMapSource();
            }
        });
    }

    clearGridSelection() {
        let dataGrid = getGridInstance(this.gridListContainer);
        let selectedKeys = dataGrid.getSelectedRowKeys();
        dataGrid.deselectRows(selectedKeys);
        this.domain.currentSelectedRecord = {};
        this.domain.currentSelectedIndex = -1;
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.tcmHostInventoryGridData.slice(),
            "paginate": false
        });
        this.domain.currentTcmHostInventoryGridData = this.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
        this.firstLoad = true;
    }

    getGridListConfigs() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.tcmHostInventoryListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        let superContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info('onContentReady', e);
            superContentReady(e);
            if (self.domain.tcmHostInventoryGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;

                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && lodash.isEqual(self.domain.currentSelectedRecord, {})) {
                        self.domain.currentSelectedRecord = self.domain.tcmHostInventoryGridData[0];
                    }
                    self.domain.currentSelectedIndex = self.domain.currentTcmHostInventoryGridData.indexOf(self.domain.currentSelectedRecord);
                    if (self.domain.currentSelectedIndex >= 0) {
                        self.changeSelectedRow();
                    }
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);

                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.mapSource.filter(self.filter ? self.filter : null);
                    self.mapSource.sort(self.sortOptions ? self.sortOptions : null);

                    self.domain.currentTcmHostInventoryGridData = self.mapSource.store()._array.slice();

                    if (self.filter || self.sortOptions) {
                        self.mapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.domain.currentTcmHostInventoryGridData = items;
                            self.setRecordAfterSortOrFilterChanged();
                        });
                    } else {
                        self.setRecordAfterSortOrFilterChanged();
                    }
                }
            }
        };

        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.domain.currentSelectedRecord = e.data;
                self.domain.currentSelectedIndex = self.domain.currentTcmHostInventoryGridData.indexOf(e.data);
            }
        };

        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false ).then(() => {
            setTimeout(()=> {
                this.scrollToSelectedListRow(dataGrid, this.domain.currentSelectedIndex);
            }, 300);
        });
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentSelectedIndex = this.domain.currentTcmHostInventoryGridData.indexOf(this.domain.currentSelectedRecord);
        if (this.domain.currentSelectedIndex == -1) {
            if (this.domain.currentTcmHostInventoryGridData.length > 0) {
                this.domain.currentSelectedIndex = 0;
                this.domain.currentSelectedRecord = this.domain.currentTcmHostInventoryGridData[0];
                this.changeSelectedRow();
            }
        } else {
            this.changeSelectedRow();
        }
    }
}

export default TcmHostInventoryListController;