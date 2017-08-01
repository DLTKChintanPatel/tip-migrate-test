'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class CaListController extends CorrectiveActionController {
    constructor(caListService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $location) {
        super('caList', dataService, correctiveactiondomain, $state, $stateParams, $q, $scope, $location);
        
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.caListService = caListService;
        this.caListGridContainer = 'caListGridContainer';
        this.caListGridConfig = this.listGetGridConfig();
        this.caListgridCanEdit = this.gridCanEdit;

        if(this.domain.getCAList().length > 0){
            this.caListGridData = this.domain.getCAList();
        }else{
            this.loadCAListGrid();
    }
    
}
    
  listGetGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.caListService.getListGridColumns(this.vari[0]);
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
            this.caListData = this.caListService.getCaData(e)
            .then(data => {
                $log.info('Received Selected Row Data: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }
                this.caListData = data;
                if(this.caListData){
                    this.domain.setCaRecord(this.caListData);
                    this.navigateToIdentificationTab(e.data);
                }
                $log.info('RESULTS: ', this.caListData);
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
        this.caListGridData = this.caListService.getCAListData()
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }
                this.caListGridData = data.caresponseDTO;
                if(this.caListGridData){
                    this.domain.setCAList(this.caListGridData);
                }
                $log.info('RESULTS: ', this.caListGridData);
            });
    }

    CreateCA(path){
        this.location.path( path );   
    };

    navigateToIdentificationTab(rowData) {
        var params = {auditDTO: rowData, fromState: this.fromState};
        $log.info('navigateToCaIdentification', params);
        //TODO super.setHeaderInfo(rowData.caDateCreat, rowData.caDateReq, rowData.caStatus, rowData.caSummary, rowData.caType, rowData.caTypeRev, rowData.canumber,rowData.casn, this.dataService.getUser().getUserData().businessUnit);
        this.navigateToIdentification(params);
    }
}

export default CaListController;
