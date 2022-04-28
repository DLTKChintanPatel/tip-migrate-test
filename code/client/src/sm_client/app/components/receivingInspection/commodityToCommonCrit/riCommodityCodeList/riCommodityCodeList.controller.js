// LINT_TAG 9FF7EEEC873249685C0CB964D282F59B16B4AC028225358E3893E591DC106D1C
'use strict';
import $log from 'hlog';
import CommodityToCommonRelation from '../riCommodityToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getAllSortOptions } from '../../../grid/grid.controller';

class RiCommodityCodeListController extends CommodityToCommonRelation {
    constructor(riCommodityCodeListService, dataService, $state, ricommoditytocommonrelationdomain, $stateParams, $q, $scope) {
        super('riCommodityCodeList', dataService, ricommoditytocommonrelationdomain, riCommodityCodeListService, $state, $stateParams, $q, $scope);
        // super.activate();
        this.riCommodityCodeListGridContainer = 'riCommodityCodeListGridContainer';
        this.dataService = dataService;
        this.riCommodityCodeListService = riCommodityCodeListService;
        this.ricommoditytocommonrelationdomain = ricommoditytocommonrelationdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.riCommodityCodeListGridConfig = this.getGridConfig();

        this.gridcanedit = false;
        this.firstLoad = true;
        var self = this;

        $scope.$on('COMMODITY_CHANGED', function(event, arg) {
            self.changeSelectedRow();
        });
        this.riCommodityListGridData = this.ricommoditytocommonrelationdomain.getCommodityListForUI();
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.riCommodityListGridData,
            "paginate": false
        });
        this.domain = ricommoditytocommonrelationdomain;
    }

    getGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.riCommodityCodeListService.getCommodityListGridColumns(this.vari[0]);
        gridConfig['paging'] = {
            "enabled":  false,
            "pageSize": 10
        };
        gridConfig['height'] = 500;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results',
        };
        gridConfig['scrolling'] = {
            "mode": 'virtual'
        };
        gridConfig['onInitialized'] = (e) =>{
            if (!this.isEmpty(this.ricommoditytocommonrelationdomain.commodityGridState)) {
                if (!this.isEmpty(this.ricommoditytocommonrelationdomain.currentCommodityCodeData)) {
                    this.ricommoditytocommonrelationdomain.commodityGridState.selectedRowKeys = this.ricommoditytocommonrelationdomain.currentCommodityCodeData;
                }
                e.component.state(this.ricommoditytocommonrelationdomain.commodityGridState);
            }
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            superOnContentReady(e);
            $log.info('onContentReady', e);
            let dataGrid = getGridInstance(this.riCommodityCodeListGridContainer);

            if (this.riCommodityListGridData && this.riCommodityListGridData.length > 0) {
                if (this.firstLoad) {
                    this.firstLoad = false;
                    this.domain.commodityListForUI = this.mapSource.store()._array;

                    if (this.isEmpty(this.domain.currentCommodityCodeData)) {
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentCommodityCodeData = this.domain.commodityListForUI[0];
                    }

                    this.changeSelectedRow();
                }

                let newFilter =  dataGrid.getCombinedFilter();
                let newSortOptions = getAllSortOptions(dataGrid);
                let isFilterOrSortChanged = this.isNewFilterOrSortApplied(this.filter, newFilter, this.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    this.filter = newFilter;
                    this.sortOptions = newSortOptions;
                    this.mapSource.filter(this.filter ? this.filter : null);
                    this.mapSource.sort(this.sortOptions ? this.sortOptions : null);
                    this.domain.commodityListForUI = this.mapSource.store()._array;
                    let self_ = this;

                    this.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self_.domain.commodityListForUI = items;
                            self_.domain.currentRecordIndex = self_.domain.commodityListForUI.indexOf(self_.domain.currentCommodityCodeData);

                            if (self_.domain.currentRecordIndex == -1 && self_.domain.commodityListForUI.length > 0) {
                                self_.domain.currentRecordIndex = 0;
                                self_.domain.currentCommodityCodeData = self_.domain.commodityListForUI[0];
                                self_.changeSelectedRow();
                            }
                        });
                }
            }
        };
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            this.ricommoditytocommonrelationdomain.setCurrentCommodityCodeData(e.selectedRowsData[0]);
            this.updateHeaderInfo(e.selectedRowsData[0]);
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.changeState();
                this.ricommoditytocommonrelationdomain.currentRecordIndex = this.ricommoditytocommonrelationdomain.commodityListForUI.indexOf(e.data);
            } else if (e.data && e.rowType == 'data') {
                this.domain.currentRecordIndex = this.domain.commodityListForUI.indexOf(e.data);
            }
        };
        gridConfig['onDisposing'] = (e) => {
            this.ricommoditytocommonrelationdomain.commodityGridState = e.component.state() ;
            $log.info('onDisposing', e);
        };
        return gridConfig;
    }

    changeState() {
        this.$state.go('app.ricommoditytocommonrelation.ricommoditytocommoncrit');
    }

    updateHeaderInfo(data) {
        if (data) {
            this.ricommoditytocommonrelationdomain.currentCommodityRecordIndex = this.ricommoditytocommonrelationdomain.commodityListForUI.indexOf(data);
            $("#commodityCode").val(data.commRefNum);
            $("#commCodeDesc").val(data.commDesc);
        }
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.riCommodityCodeListGridContainer);
        dataGrid.selectRows(this.ricommoditytocommonrelationdomain.currentCommodityCodeData, false);
        this.scrollToSelectedListRow(dataGrid, this.ricommoditytocommonrelationdomain.currentRecordIndex );
    }

    isEmpty(obj) {
        for (var key in obj) {
            if (obj.hasOwnProperty(key))
                return false;
        }
        return true;
    }
}

export default RiCommodityCodeListController;
