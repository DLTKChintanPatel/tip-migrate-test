// LINT_TAG D079FEEF4694E7C6FA2096E01CCE88228FA0435682FA58F84E5FCAB1A7F5FBF1
'use strict';
import $log from 'hlog';
import PartGroupToCommonRelationController from '../riPartGroupToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick } from '../../../grid/grid.controller';

class RiPartGroupListController extends PartGroupToCommonRelationController {
    constructor(riPartGroupListService, dataService, $state, ripartgrouptocommonrelationdomain, $stateParams, $q, $scope) {
        super('riPartGroupList', dataService, ripartgrouptocommonrelationdomain, riPartGroupListService, $state, $stateParams, $q, $scope);
        // super.activate();
        this.riPartGroupListGridContainer = 'riPartGroupListGridContainer';
        this.dataService = dataService;
        this.scope = $scope
        this.riPartGroupListService = riPartGroupListService;
        this.domain = ripartgrouptocommonrelationdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.domain.isPartGroupRelationActive = true
        this.riPartGroupListGridConfig = this.getGridConfig();
        this.riPartGroupListGridData = this.domain.getPartGroupListForUI();
        this.mapSource = new DevExpress.data.DataSource({
            store: this.riPartGroupListGridData,
            paginate: false
        });

        this.gridcanedit = false;
        var self = this

        $scope.$on('PART_GROUP_RECORD_CHANGED',function(event,arg){
            self.changeSelectedRow();
         });
    }

    getGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.riPartGroupListService.getPartGroupListGridColumns(this.vari[0]);
        gridConfig['paging'] = {
            pageSize: 10
        }
        gridConfig['height'] = 500
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
        }
        gridConfig['onInitialized'] = (e) =>{
            if(!this.isEmpty(this.domain.partGroupGridState)){
                if(!this.isEmpty(this.domain.currentPartGroupData)){
                    this.domain.partGroupGridState.selectedRowKeys = this.domain.currentPartGroupData
                }
                e.component.state(this.domain.partGroupGridState);
            }
        }
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {   
            superOnContentReady(e);
            let dataGrid = getGridInstance(this.riPartGroupListGridContainer);
            let filter =  dataGrid.getCombinedFilter();
            let sortOptions =  dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            if(filter){
                this.domain.currentPartGroupData = {}
            }
            if(!this.isEmpty(this.domain.currentPartGroupData)){
                this.changeSelectedRow();
            }else{
                e.component.selectRowsByIndexes(0);
                this.domain.currentPartGroupData = e.component.getSelectedRowsData()[0]
                this.updateHeaderInfo(e.component.getSelectedRowsData()[0])
            }   
            this.mapSource.filter(filter ? filter: null);
            this.mapSource.sort(sortOptions ? sortOptions:null);
            this.domain.partGroupList = this.mapSource.store()._array;
            // dataGrid.filter(filter);
            let self_ = this
            if (filter || sortOptions){
                this.mapSource.load()
                .done(function (items) {
                    $log.info('My filtered datasource', items);
                    
                    self_.domain.partGroupList= items;
                });
            }

        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
            this.domain.setCurrentPartGroupData(e.selectedRowsData[0]);
            this.updateHeaderInfo(e.selectedRowsData[0]);
            
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.changeState();
            }
        };
        gridConfig['onDisposing'] = (e) => {
            
            this.domain.partGroupGridState = e.component.state() ;
            $log.info('onDisposing', e);
            
        }
        return gridConfig;   
    }

    changeState(){
        this.$state.go('app.ripartgrouptocommonrelation.ripartgrouptocommoncrit');
    }

    updateHeaderInfo(data){
        if(data){
            this.domain.currentPartGroupRecordIndex = this.domain.partGroupListForUI.indexOf(data);
            $("#partGroup").val(data.partGroup)
            $("#partGroupDesc").val(data.partGroupDesc)
        }

    }

    changeSelectedRow(){
        let dataGrid = getGridInstance(this.riPartGroupListGridContainer);
        dataGrid.selectRows(this.domain.currentPartGroupData, false);
    }

    isEmpty(obj) {
        for(var key in obj) {
            if(obj.hasOwnProperty(key))
                return false;
        }
        return true;
    }

}

export default RiPartGroupListController;
