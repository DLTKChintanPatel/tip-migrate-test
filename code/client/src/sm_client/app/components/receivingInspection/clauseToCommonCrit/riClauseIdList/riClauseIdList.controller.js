// LINT_TAG 7DE7EB092065BE09E2564778A84A9AD8F5CAA98BA676DB4EA55456A0FECC41F0
'use strict';
import $log from 'hlog';
import CommodityToCommonRelation from '../riClauseToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance, gridDoubleClick } from '../../../grid/grid.controller';

class RiClauseIdListController extends CommodityToCommonRelation {
    constructor(riClauseIdListService, dataService, $state, riclausetocommonrelationdomain, $stateParams, $q, $scope) {
        super('riClauseIdList', dataService, riclausetocommonrelationdomain, riClauseIdListService, $state, $stateParams, $q, $scope);
        // super.activate();
        this.riClauseIdListGridContainer = 'riClauseIdListGridContainer';
        this.dataService = dataService;
        this.riClauseIdListService = riClauseIdListService;
        this.riclausetocommonrelationdomain = riclausetocommonrelationdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.riClauseIdListGridConfig = this.getGridConfig();
        this.riClauseListGridData = this.riclausetocommonrelationdomain.getCommodityListForUI();

        this.mapSource = new DevExpress.data.DataSource({
            store: this.riClauseListGridData,
            paginate: false
        });  
        this.gridcanedit = false;
        var self = this

        $scope.$on('CLAUSE_CHANGED',function(event,arg){
            self.changeSelectedRow();
         });
    }

    getGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.riClauseIdListService.getCommodityListGridColumns(this.vari[0]);
        gridConfig['paging'] = {
            pageSize: 10
        }
        gridConfig['height'] = 500
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
        }
        gridConfig['onInitialized'] = (e) =>{
            if(!this.isEmpty(this.riclausetocommonrelationdomain.commodityGridState)){
                if(!this.isEmpty(this.riclausetocommonrelationdomain.currentCommodityCodeData)){
                    this.riclausetocommonrelationdomain.commodityGridState.selectedRowKeys = this.riclausetocommonrelationdomain.currentCommodityCodeData
                }
                e.component.state(this.riclausetocommonrelationdomain.commodityGridState);
            }
        }
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {   
            superOnContentReady(e);  
            $log.info('onContentReady', e);
            let dataGrid = getGridInstance(this.riClauseIdListGridContainer);
            let filter =  dataGrid.getCombinedFilter();
            let sortOptions =  dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            if(filter){
                this.riclausetocommonrelationdomain.currentCommodityCodeData = {}
            }
            if(!this.isEmpty(this.riclausetocommonrelationdomain.currentCommodityCodeData)){
                this.changeSelectedRow();
            }else{
                e.component.selectRowsByIndexes(0);
                this.riclausetocommonrelationdomain.currentCommodityCodeData = e.component.getSelectedRowsData()[0]
                this.updateHeaderInfo(e.component.getSelectedRowsData()[0])
            }   
            this.mapSource.filter(filter ? filter: null);
            this.mapSource.sort(sortOptions ? sortOptions:null);
            this.riclausetocommonrelationdomain.commodityList = this.mapSource.store()._array;
            // dataGrid.filter(filter);
            let self_ = this
            if (filter || sortOptions){
                this.mapSource.load()
                .done(function (items) {
                    $log.info('My filtered datasource', items);
                    
                    self_.riclausetocommonrelationdomain.commodityList= items;
                });
            }

        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
            this.riclausetocommonrelationdomain.setCurrentCommodityCodeData(e.selectedRowsData[0]);
            this.updateHeaderInfo(e.selectedRowsData[0]);
            
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (gridDoubleClick(e)) {
                this.changeState();
            }
            
        }
        gridConfig['onDisposing'] = (e) => {
            
            this.riclausetocommonrelationdomain.commodityGridState = e.component.state() ;
            $log.info('onDisposing', e);
            
        }
        return gridConfig;   
    }

    changeState(){
        this.$state.go('app.riclausetocommonrelation.riclausetocommoncrit');
    }

    updateHeaderInfo(data){
        if(data){
            this.riclausetocommonrelationdomain.currentCommodityRecordIndex = this.riclausetocommonrelationdomain.commodityListForUI.indexOf(data);
            $("#commodityCode").val(data.commRefNum)
            $("#commCodeDesc").val(data.commDesc)
        }

    }

    changeSelectedRow(){
        let dataGrid = getGridInstance(this.riClauseIdListGridContainer);
        dataGrid.selectRows(this.riclausetocommonrelationdomain.currentCommodityCodeData, false);
    }

    isEmpty(obj) {
        for(var key in obj) {
            if(obj.hasOwnProperty(key))
                return false;
        }
        return true;
    }

}

export default RiClauseIdListController;
