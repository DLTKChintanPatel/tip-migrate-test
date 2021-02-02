// LINT_TAG C2500D410BBFF8D31550190ED9461467EB2721E69B10614370BE7541ED84D2A0
'use strict';
import $log from 'hlog';
import ClauseToCommonRelation from '../riClauseToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick } from '../../../grid/grid.controller';

class RiClauseIdListController extends ClauseToCommonRelation {
    constructor(riClauseIdListService, dataService, $state, riclausetocommonrelationdomain, $stateParams, $q, $scope) {
        super('riClauseIdList', dataService, riclausetocommonrelationdomain, riClauseIdListService, $state, $stateParams, $q, $scope);
        // super.activate();
        this.riClauseIdListGridContainer = 'riClauseIdListGridContainer';
        this.dataService = dataService;
        this.riClauseIdListService = riClauseIdListService;
        this.riclausetocommonrelationdomain = riclausetocommonrelationdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.riClauseIdListGridConfig = this.getGridConfig();
        this.riClauseListGridData = this.riclausetocommonrelationdomain.getClauseListForUI();

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.riClauseListGridData,
            "paginate": false
        });
        this.gridcanedit = false;
        this.firstLoad = true;
        var self = this;

        $scope.$on('CLAUSE_CHANGED', function(event, arg) {
            self.changeSelectedRow();
        });
    }

    getGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.riClauseIdListService.getClauseListGridColumns(this.vari[0]);
        gridConfig['paging'] = {
            "enabled":  false,
            "pageSize": 12
        };
        gridConfig['height'] = 500;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results',
        };
        gridConfig['scrolling'] = {
            "mode": 'virtual'
        };
        gridConfig['onInitialized'] = (e) =>{
            if (!this.isEmpty(this.riclausetocommonrelationdomain.clauseGridState)) {
                if (!this.isEmpty(this.riclausetocommonrelationdomain.currentClauseCodeData)) {
                    this.riclausetocommonrelationdomain.clauseGridState.selectedRowKeys = this.riclausetocommonrelationdomain.currentClauseCodeData;
                }
                e.component.state(this.riclausetocommonrelationdomain.clauseGridState);
            }
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            superOnContentReady(e);
            $log.info('onContentReady', e);
            let dataGrid = getGridInstance(this.riClauseIdListGridContainer);

            if ( this.firstLoad ) {
                this.firstLoad = false;
                let filter =  dataGrid.getCombinedFilter();
                let sortOptions =  dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                if (filter) {
                    this.riclausetocommonrelationdomain.currentClauseCodeData = {};
                }
                if (!this.isEmpty(this.riclausetocommonrelationdomain.currentClauseCodeData)) {
                    this.changeSelectedRow();
                } else {
                    e.component.selectRowsByIndexes(0);
                    this.riclausetocommonrelationdomain.currentClauseCodeData = e.component.getSelectedRowsData()[0];
                    this.updateHeaderInfo(e.component.getSelectedRowsData()[0]);
                }
                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);
                this.riclausetocommonrelationdomain.clauseListForUI = this.mapSource.store()._array;
                // dataGrid.filter(filter);
                let self_ = this;
                if (filter || sortOptions) {
                    this.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);

                            self_.riclausetocommonrelationdomain.clauseListForUI = items;
                        });
                }
            }
        };
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            this.riclausetocommonrelationdomain.setCurrentClauseCodeData(e.selectedRowsData[0]);
            this.updateHeaderInfo(e.selectedRowsData[0]);
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.changeState();
            }
        };
        gridConfig['onDisposing'] = (e) => {
            this.riclausetocommonrelationdomain.clauseGridState = e.component.state() ;
            $log.info('onDisposing', e);
        };
        return gridConfig;
    }

    changeState() {
        this.$state.go('app.riclausetocommonrelation.riclausetocommoncrit');
    }

    updateHeaderInfo(data) {
        if (data) {
            this.riclausetocommonrelationdomain.currentClauseRecordIndex = this.riclausetocommonrelationdomain.clauseListForUI.indexOf(data);
            $("#clauseCode").val(data.clauseCode);
            $("#clauseDesc").val(data.clauseDesc);
        }
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.riClauseIdListGridContainer);
        dataGrid.selectRows(this.riclausetocommonrelationdomain.currentClauseCodeData, false);
        this.scrollToSelectedListRow(dataGrid, this.riclausetocommonrelationdomain.currentRecordIndex );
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

export default RiClauseIdListController;
