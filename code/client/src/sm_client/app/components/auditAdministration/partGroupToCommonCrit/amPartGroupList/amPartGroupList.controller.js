// LINT_TAG 2C7846E9FA354DDA7D5A94F36E3D338C8E246574E33519A210CECD5CC807B5F8
'use strict';
import $log from 'hlog';
import PartGroupToCommonRelationController from '../amPartGroupToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick } from '../../../grid/grid.controller';

class AmPartGroupListController extends PartGroupToCommonRelationController {
    constructor(amPartGroupListService, dataService, $state, ampartgrouptocommonrelationdomain, $stateParams, $q, $scope) {
        super('amPartGroupList', dataService, ampartgrouptocommonrelationdomain, amPartGroupListService, $state, $stateParams, $q, $scope);
        // super.activate();
        this.amPartGroupListGridContainer = 'amPartGroupListGridContainer';
        this.dataService = dataService;
        this.scope = $scope;
        this.amPartGroupListService = amPartGroupListService;
        this.domain = ampartgrouptocommonrelationdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.domain.isPartGroupRelationActive = true;
        this.amPartGroupListGridConfig = this.getGridConfig();
        this.amPartGroupListGridData = this.domain.getPartGroupListForUI();
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.amPartGroupListGridData,
            "paginate": false
        });

        this.gridcanedit = false;
        var self = this;

        $scope.$on('PART_GROUP_RECORD_CHANGED', function(event, arg) {
            self.changeSelectedRow();
        });
    }

    getGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.amPartGroupListService.getPartGroupListGridColumns(this.vari[0]);
        gridConfig['height'] = 500;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results',
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig['onInitialized'] = (e) =>{
            if (!this.isEmpty(this.domain.partGroupGridState)) {
                if (!this.isEmpty(this.domain.currentPartGroupData)) {
                    this.domain.partGroupGridState.selectedRowKeys = this.domain.currentPartGroupData;
                }
                e.component.state(this.domain.partGroupGridState);
            }
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            superOnContentReady(e);
            let dataGrid = getGridInstance(this.amPartGroupListGridContainer);
            let filter =  dataGrid.getCombinedFilter();
            let sortOptions =  dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            if (filter) {
                this.domain.currentPartGroupData = {};
            }
            if (!this.isEmpty(this.domain.currentPartGroupData)) {
                this.changeSelectedRow();
            } else {
                e.component.selectRowsByIndexes(0);
                this.domain.currentPartGroupData = e.component.getSelectedRowsData()[0];
                this.updateHeaderInfo(e.component.getSelectedRowsData()[0]);
            }
            this.mapSource.filter(filter ? filter : null);
            this.mapSource.sort(sortOptions ? sortOptions : null);
            this.domain.partGroupList = this.mapSource.store()._array;
            // dataGrid.filter(filter);
            let self_ = this;
            if (filter || sortOptions) {
                this.mapSource.load()
                    .done(function (items) {
                        $log.info('My filtered datasource', items);

                        self_.domain.partGroupList = items;
                    });
            }
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            superOnRowScroll(e);
            this.domain.setCurrentPartGroupData(e.selectedRowsData[0]);
            this.updateHeaderInfo(e.selectedRowsData[0]);
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (gridDoubleClick(e)) {
                this.changeState();
            }
        };
        gridConfig['onDisposing'] = (e) => {
            this.domain.partGroupGridState = e.component.state() ;
            $log.info('onDisposing', e);
        };
        return gridConfig;
    }

    changeState() {
        this.$state.go('app.ampartgrouptocommonrelation.ampartgrouptocommoncrit');
    }

    updateHeaderInfo(data) {
        if (data) {
            this.domain.currentPartGroupRecordIndex = this.domain.partGroupListForUI.indexOf(data);
            $("#partGroup").val(data.partGroup);
            $("#partGroupDesc").val(data.partGroupDesc);
        }
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.amPartGroupListGridContainer);
        dataGrid.selectRows(this.domain.currentPartGroupData, false);
    }

    isEmpty(obj) {
        for (var key in obj) {
            if (obj.hasOwnProperty(key))
                return false;
        }
        return true;
    }
}

export default AmPartGroupListController;
