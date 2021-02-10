// LINT_TAG 360656CA0BF1311A9FA6D35994489FF5E0F6D43E83D0E4783EBF30E36FA5D8DB
'use strict';
import $log from 'hlog';
import CommodityToCommonRelation from '../amCommodityToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick } from '../../../grid/grid.controller';

class AmCommodityCodeListController extends CommodityToCommonRelation {
    constructor(amCommodityCodeListService, dataService, $state, amcommoditytocommonrelationdomain, $stateParams, $q, $scope) {
        super('amCommodityCodeList', dataService, amcommoditytocommonrelationdomain, amCommodityCodeListService, $state, $stateParams, $q, $scope);
        // super.activate();
        this.amCommodityCodeListGridContainer = 'amCommodityCodeListGridContainer';
        this.dataService = dataService;
        this.amCommodityCodeListService = amCommodityCodeListService;
        this.amcommoditytocommonrelationdomain = amcommoditytocommonrelationdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.amCommodityCodeListGridConfig = this.getGridConfig();
        this.amCommodityListGridData = this.amcommoditytocommonrelationdomain.getCommodityListForUI();

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.amCommodityListGridData,
            "paginate": false
        });
        this.gridcanedit = false;
        this.firstLoad = true;
        var self = this;

        $scope.$on('COMMODITY_CHANGED', function(event, arg) {
            self.changeSelectedRow();
        });
    }

    getGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.amCommodityCodeListService.getCommodityListGridColumns(this.vari[0]);
        // gridConfig['paging'] = {
        //     pageSize: 10
        // }
        gridConfig['height'] = 500;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results',
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig['onInitialized'] = (e) =>{
            if (!this.isEmpty(this.amcommoditytocommonrelationdomain.commodityGridState)) {
                if (!this.isEmpty(this.amcommoditytocommonrelationdomain.currentCommodityCodeData)) {
                    this.amcommoditytocommonrelationdomain.commodityGridState.selectedRowKeys = this.amcommoditytocommonrelationdomain.currentCommodityCodeData;
                }
                e.component.state(this.amcommoditytocommonrelationdomain.commodityGridState);
            }
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            superOnContentReady(e);
            $log.info('onContentReady', e);
            let dataGrid = getGridInstance(this.amCommodityCodeListGridContainer);
            if ( this.firstLoad ) {
                this.firstLoad = false;
                let filter =  dataGrid.getCombinedFilter();
                let sortOptions =  dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                if (filter) {
                    this.amcommoditytocommonrelationdomain.currentCommodityCodeData = {};
                }
                if (!this.isEmpty(this.amcommoditytocommonrelationdomain.currentCommodityCodeData)) {
                    this.changeSelectedRow();
                } else {
                    e.component.selectRowsByIndexes(0);
                    this.amcommoditytocommonrelationdomain.currentCommodityCodeData = e.component.getSelectedRowsData()[0];
                    this.updateHeaderInfo(e.component.getSelectedRowsData()[0]);
                }
                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);
                this.amcommoditytocommonrelationdomain.commodityList = this.mapSource.store()._array;
                this.amcommoditytocommonrelationdomain.setCommodityListForUI(this.mapSource.store()._array);
                // dataGrid.filter(filter);
                let self_ = this;
                if (filter || sortOptions) {
                    this.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);

                            self_.amcommoditytocommonrelationdomain.commodityList = items;
                            self_.amcommoditytocommonrelationdomain.setCommodityListForUI(items);
                        });
                }
            }
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            this.amcommoditytocommonrelationdomain.setCurrentCommodityCodeData(e.selectedRowsData[0]);
            this.updateHeaderInfo(e.selectedRowsData[0]);
            superOnRowScroll(e);
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.changeState();
            }
        };
        gridConfig['onDisposing'] = (e) => {
            this.amcommoditytocommonrelationdomain.commodityGridState = e.component.state() ;
            $log.info('onDisposing', e);
        };
        return gridConfig;
    }

    changeState() {
        this.$state.go('app.amcommoditytocommonrelation.amcommoditytocommoncrit');
    }

    updateHeaderInfo(data) {
        if (data) {
            this.amcommoditytocommonrelationdomain.currentCommodityRecordIndex = this.amcommoditytocommonrelationdomain.commodityListForUI.indexOf(data);
            $("#commodityCode").val(data.commRefNum);
            $("#commCodeDesc").val(data.commDesc);
        }
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.amCommodityCodeListGridContainer);
        dataGrid.selectRows(this.amcommoditytocommonrelationdomain.currentCommodityCodeData, false);
        //  this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex );
    }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    scrollToSelectedListRow(dataGrid, rowIndex) {
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            if (pageIndex !== dataGrid.pageIndex()) {
                dataGrid.pageIndex(pageIndex);
            }
        }
    }

    isEmpty(obj) {
        for (var key in obj) {
            if (obj.hasOwnProperty(key))
                return false;
        }
        return true;
    }
}

export default AmCommodityCodeListController;
