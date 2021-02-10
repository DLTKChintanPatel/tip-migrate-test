// LINT_TAG 3B572144072F1D3E6AB988EABEC267315BE7D3973B33745276A30857E043366F
'use strict';
import $log from 'hlog';
import ProcessToCommonRelation from '../amProcessToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick } from '../../../grid/grid.controller';

class AmProcessCodeListController extends ProcessToCommonRelation {
    constructor(amProcessCodeListService, dataService, $state, amprocesstocommonrelationdomain, $stateParams, $q, $scope) {
        super('amProcessCodeList', dataService, amprocesstocommonrelationdomain, amProcessCodeListService, $state, $stateParams, $q, $scope);
        // super.activate();
        this.amProcessCodeListGridContainer = 'amProcessCodeListGridContainer';
        this.dataService = dataService;
        this.amProcessCodeListService = amProcessCodeListService;
        this.domain = amprocesstocommonrelationdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.amProcessCodeListGridConfig = this.getGridConfig();
        this.amProcessListGridData = this.domain.getProcessListForUI();

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.amProcessListGridData,
            "paginate": false
        });
        this.gridcanedit = false;
        var self = this;

        $scope.$on('PROCESS_CHANGED', function(event, arg) {
            self.changeSelectedRow();
        });
    }

    getGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.amProcessCodeListService.getProcessListGridColumns(this.vari[0]);
        gridConfig['paging'] = {
            "pageSize": 1000
        };
        gridConfig['height'] = 500;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results',
        };
        gridConfig.scrolling = {
            "mode": "standard"
        };
        gridConfig['onInitialized'] = (e) =>{
            if (!this.isEmpty(this.domain.processGridState)) {
                if (!this.isEmpty(this.domain.currentProcessCodeData)) {
                    this.domain.processGridState.selectedRowKeys = this.domain.currentProcessCodeData;
                }
                e.component.state(this.domain.processGridState);
            }
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            let dataGrid = getGridInstance(this.amProcessCodeListGridContainer);
            let filter =  dataGrid.getCombinedFilter();
            let sortOptions =  dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            if (filter) {
                this.domain.currentProcessCodeData = {};
            }
            if (!this.isEmpty(this.domain.currentProcessCodeData)) {
                this.changeSelectedRow();
            } else {
                e.component.selectRowsByIndexes(0);
                this.domain.currentProcessCodeData = e.component.getSelectedRowsData()[0];
                this.updateHeaderInfo(e.component.getSelectedRowsData()[0]);
            }
            this.mapSource.filter(filter ? filter : null);
            this.mapSource.sort(sortOptions ? sortOptions : null);
            this.domain.processList = this.mapSource.store()._array.slice();
            // dataGrid.filter(filter);
            let self_ = this;
            if (filter || sortOptions) {
                this.mapSource.load()
                    .done(function (items) {
                        $log.info('My filtered datasource', items);
                        self_.domain.processList = items;
                        self_.domain.setCurrentProcessCodeData(self_.domain.currentProcessCodeData);
                    });
            } else {
                this.domain.setCurrentProcessCodeData(this.domain.currentProcessCodeData);
            }
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            superOnRowScroll(e);
            this.domain.setCurrentProcessCodeData(e.selectedRowsData[0]);
            this.updateHeaderInfo(e.selectedRowsData[0]);
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.changeState();
            }
        };
        gridConfig['onDisposing'] = (e) => {
            this.domain.processGridState = e.component.state() ;
            $log.info('onDisposing', e);
        };
        return gridConfig;
    }

    changeState() {
        this.$state.go('app.amprocesstocommonrelation.amprocesstocommoncrit');
    }

    updateHeaderInfo(data) {
        if (data) {
            this.domain.currentProcessRecordIndex = this.domain.processListForUI.indexOf(data);
            $("#processCode").val(data.processCode);
            $("#procCodeDesc").val(data.processDesc);
        }
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.amProcessCodeListGridContainer);
        dataGrid.selectRows(this.domain.getCurrentProcessCodeData(), false);
    }

    isEmpty(obj) {
        for (var key in obj) {
            if (obj.hasOwnProperty(key))
                return false;
        }
        return true;
    }
}

export default AmProcessCodeListController;
