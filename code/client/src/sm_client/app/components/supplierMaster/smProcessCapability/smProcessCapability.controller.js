'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class SmProcessCapabilityController extends SupplierMasterController {
    constructor(smProcessCapabilityService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location) {
        super('smProcessCapability', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location);
        
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.smProcessCapabilityService = smProcessCapabilityService;
        this.smProcessCapabilityGridContainer = 'smProcessCapabilityGridContainer';
        this.smTypeListGridContainer = 'smTypeListGridContainer';
        this.smProcessCapabilityGridConfig = this.getListGridConfig();
        this.smProcessCapabilitygridCanEdit = this.gridCanEdit;
        if(this.domain.getSMList().length > 0){
            this.smProcessCapabilityGridData = this.domain.getSMList();
        }else{
            this.loadSMProcessCapabilityGrid();
        }
}
    
  getListGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.smProcessCapabilityService.getListGridColumns(this.vari[0]);
        gridConfig['editing'] =  {
            mode: 'row'
        }
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': false,  
            'editing.allowDeleting': false, 
            'editing.allowAdding': false, 
        }
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);           
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        }
        gridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowRemoving', e);            
        }
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);            
        }
        return gridConfig;   
    }

    loadSMProcessCapabilityGrid() {
        this.smProcessCapabilityGridData = this.smProcessCapabilityService.getSMProcessCapabilityData()
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }else{
                    this.smProcessCapabilityGridData = data.smresponseDTO;
                    this.smPwadmin = data.smPwadmin;
                    this.domain.setSmPwadmin(this.smPwadmin);
                    // this.domain.setCAList(this.caListGridData);
                }
            });
    }
}

export default SmProcessCapabilityController;
