'use strict';
import $log from 'hlog';
import NonconformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class NcListController extends NonconformanceController {
    constructor(ncListService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $location) {
        super('ncList', dataService, nonconformancedomain, $state, $stateParams, $q, $scope, $location);
        
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.ncListService = ncListService;
        this.ncListGridContainer = 'ncListGridContainer';
        this.ncListGridConfig = this.listGetGridConfig();
        this.ncListgridCanEdit = this.gridCanEdit;

        if(this.domain.getNcList().length > 0){
            this.ncListGridData = this.domain.getNcList();
        }else{
            this.loadCAListGrid();
        }
    
}
    
  listGetGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ncListService.getListGridColumns(this.vari[0]);
        gridConfig['editing'] =  {
            mode: 'row'
}
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': false,  
            'editing.allowDeleting': 'vm.gridcanedit', 
            'editing.allowAdding': 'vm.gridcanedit', 
        }
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);         
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);           
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.ncListData = this.ncListService.getNcData(e)
            .then(data => {
                $log.info('Received Selected Row Data: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }
                this.ncListData = data;
                if(this.ncListData){
                    this.domain.setNcRecord(this.ncListData);
                    // this.navigateToIdentificationTab(e.data);
                }
                $log.info('RESULTS: ', this.ncListData);
            });
        }
        gridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowRemoving', e);            
        }
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);            
        }
        return gridConfig;   
    }

     loadCAListGrid() {
        this.ncListGridData = this.ncListService.getNcListData()
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }
                this.ncListGridData = data.ncList;
                if(this.caListGridData){
                    this.domain.setNcList(this.ncListGridData);
                }
                $log.info('RESULTS: ', this.ncListGridData);
            });
    }

//     CreateCA(path){
//         this.location.path( path );   
//     };

//     navigateToIdentificationTab(rowData) {
//         var params = {auditDTO: rowData, fromState: this.fromState};
//         $log.info('navigateToCaIdentification', params);
//         //TODO super.setHeaderInfo(rowData.caDateCreat, rowData.caDateReq, rowData.caStatus, rowData.caSummary, rowData.caType, rowData.caTypeRev, rowData.canumber,rowData.casn, this.dataService.getUser().getUserData().businessUnit);
//         this.navigateToIdentification(params);
//     }
}

export default NcListController;
