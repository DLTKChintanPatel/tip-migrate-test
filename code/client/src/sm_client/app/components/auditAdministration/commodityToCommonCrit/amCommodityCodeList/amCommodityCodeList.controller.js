// LINT_TAG 8422A2F05B5C945539CFB94D081C01119C2505472682F24A4570CA6EDB797594
'use strict';
import $log from 'hlog';
import AuditAdministrationController from '../../auditAdministration.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../../grid/grid.controller';

class AmCommodityCodeListController extends AuditAdministrationController {
    constructor(amCommodityCodeListService, dataService, $state, auditadministrationdomain, $stateParams, $q, $scope) {
        super('amCommodityCodeList', dataService, auditadministrationdomain, $state, $stateParams, $q, $scope);
        // super.activate();
        this.amCommodityCodeListGridContainer = 'amCommodityCodeListGridContainer';
        this.dataService = dataService;
        this.amCommodityCodeListService = amCommodityCodeListService;
        this.auditadministrationdomain = auditadministrationdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.amCommodityCodeListGridConfig = this.getGridConfig();
        this.amCommodityListGridData = this.auditadministrationdomain.getCommodityListForUI();

        this.mapSource = new DevExpress.data.DataSource({
            store: this.amCommodityListGridData,
            paginate: false
        });  
        this.gridcanedit = false;
        var self = this

        $scope.$on('COMMODITY_CHANGED',function(event,arg){
            self.changeSelectedRow();
         });
    }

    getGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.amCommodityCodeListService.getCommodityListGridColumns();
        gridConfig['paging'] = {
            pageSize: 10
        }
        gridConfig['height'] = 500
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
        }
        gridConfig['onInitialized'] = (e) =>{
            if(!this.isEmpty(this.auditadministrationdomain.commodityGridState)){
                if(!this.isEmpty(this.auditadministrationdomain.currentCommodityCodeData)){
                    this.auditadministrationdomain.commodityGridState.selectedRowKeys = this.auditadministrationdomain.currentCommodityCodeData
                }
                e.component.state(this.auditadministrationdomain.commodityGridState);
            }
        }
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {   
            superOnContentReady(e);  
            $log.info('onContentReady', e);
            let dataGrid = getGridInstance(this.amCommodityCodeListGridContainer);
            let filter =  dataGrid.getCombinedFilter();
            let sortOptions =  dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            if(filter){
                this.auditadministrationdomain.currentCommodityCodeData = {}
            }
            if(!this.isEmpty(this.auditadministrationdomain.currentCommodityCodeData)){
                this.changeSelectedRow();
            }else{
                e.component.selectRowsByIndexes(0);
                this.auditadministrationdomain.currentCommodityCodeData = e.component.getSelectedRowsData()[0]
                this.updateHeaderInfo(e.component.getSelectedRowsData()[0])
            }   
            this.mapSource.filter(filter ? filter: null);
            this.mapSource.sort(sortOptions ? sortOptions:null);
            this.auditadministrationdomain.commodityList = this.mapSource.store()._array;
            // dataGrid.filter(filter);
            let self_ = this
            if (filter || sortOptions){
                this.mapSource.load()
                .done(function (items) {
                    $log.info('My filtered datasource', items);
                    
                    self_.auditadministrationdomain.commodityList= items;
                });
            }

        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
            this.auditadministrationdomain.setCurrentCommodityCodeData(e.selectedRowsData[0]);
            this.updateHeaderInfo(e.selectedRowsData[0]);
            
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.changeState();
            
        }
        gridConfig['onDisposing'] = (e) => {
            
            this.auditadministrationdomain.commodityGridState = e.component.state() ;
            $log.info('onDisposing', e);
            
        }
        return gridConfig;   
    }

    changeState(){
        this.$state.go('app.auditadministration.amcommoditytocommoncrit');
    }

    updateHeaderInfo(data){
        if(data){
            this.auditadministrationdomain.currentCommodityRecordIndex = this.auditadministrationdomain.commodityListForUI.indexOf(data);
            $("#commodityCode").val(data.commRefNum)
            $("#commCodeDesc").val(data.commDesc)
        }

    }

    changeSelectedRow(){
        let dataGrid = getGridInstance(this.amCommodityCodeListGridContainer);
        dataGrid.selectRows(this.auditadministrationdomain.currentCommodityCodeData, false);
    }

    isEmpty(obj) {
        for(var key in obj) {
            if(obj.hasOwnProperty(key))
                return false;
        }
        return true;
    }

}

export default AmCommodityCodeListController;
