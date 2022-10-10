// LINT_TAG 4E9C865C52305BE065EFABCBF9430D7B93F81DB897014555A9604B02E444446E

import TcmHostInventoryController from '../tcmHostInventory.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick, getAllSortOptions } from './../../../grid/grid.controller';
import $log from 'hlog';

class TcmHostInventoryListController extends TcmHostInventoryController {
    constructor(tcmHostInventoryListService, tcmHostInventoryDomain, $timeout, messageDialogBoxService, dataService, $state, $q, $scope) {
        super('tcmHostInventoryList', tcmHostInventoryListService, tcmHostInventoryDomain, $timeout, messageDialogBoxService, dataService, $state, $q, $scope);

        this.tcmHostInventoryListService = tcmHostInventoryListService;
        this.tcmHostInventoryListGridContainer = this.enums.TCM_HOST_INVENTORY_LIST_GRID_CONTAINER;
        this.tcmHostInventoryListGenericName = this.enums.TCM_HOST_INVENTORY_LIST_GRID_GENERIC_NAME;

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        $scope.$on('UPDATE_LANG', function () {
            self.vari = self.dataService.returnLanguage();
        });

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
        this.tcmHostInventoryListService.getGLotTransactionsList(params).then(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.tcmHostInventoryGridData = data.tcmHostInventoryList;
                this.currentSelectedRecord = 0;
                this.currentRecordIndex = 0;
                this.createMapSource();
            }
        });
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.tcmHostInventoryGridData.slice(),
            "paginate": false
        });
        this.domain.currentHostInventoryGridData = this.mapSource.store()._array.slice();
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
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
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
                    if (selectedKeys.length == 0 && self.domain.selectedRow == null) {
                        self.domain.currentSelectedRecord = self.domain.tcmHostInventoryGridData[0];
                    }
                    self.domain.currentRecordIndex = self.domain.currentHostInventoryGridData.indexOf(self.domain.currentSelectedRecord);
                    if (self.domain.currentRecordIndex >= 0) {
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

                    self.domain.currentHostInventoryGridData = self.mapSourc.store()._array.slice();

                    if (self.filter || self.sortOptions) {
                        self.mapSourc.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.domain.currentHostInventoryGridData = items;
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
                self.domain.currentRecordIndex = self.domain.currentHostInventoryGridData.indexOf(e.data);
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.domain.currentSelectedRecord = e.selectedRowsData[0];
                self.domain.currentRecordIndex = self.domain.currentHostInventoryGridData.indexOf(e.selectedRowsData[0]);
            } else {
                self.clearGridSelection();
            }
        };

        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false ).then(() => {
            setTimeout(()=> {
                this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
            }, 300);
        });
    }
}

export default TcmHostInventoryListController;